import React, { useImperativeHandle } from "react";
import { useDispatch, useStore } from "react-redux";

import { reduxActions } from "@/components/file-browser-core/redux/reducers";
import { selectSelectionMap } from "@/components/file-browser-core/redux/selectors";
import { thunkRequestFileAction } from "@/components/file-browser-core/redux/thunks/dispatchers.thunks";
import { FileAction } from "@/components/file-browser-core/types/action.types";
import { FileBrowserHandle } from "@/components/file-browser-core/types/file-browser.types";
import { FbDispatch, RootState } from "@/components/file-browser-core/types/redux.types";

export const useFileBrowserHandle = (ref: React.Ref<FileBrowserHandle>) => {
  const store = useStore<RootState>();
  const dispatch: FbDispatch = useDispatch();

  useImperativeHandle(
    ref,
    () => ({
      getFileSelection(): Set<string> {
        const selectionMap = selectSelectionMap(store.getState());
        const selectionSet = new Set(Object.keys(selectionMap));
        return selectionSet;
      },
      setFileSelection(selection, reset = true): void {
        const fileIds = Array.from(selection);
        dispatch(reduxActions.selectFiles({ fileIds, reset }));
      },
      async requestFileAction<Action extends FileAction>(
        action: Action,
        payload: Action["__payloadType"],
      ): Promise<void> {
        return Promise.resolve(
          dispatch(thunkRequestFileAction(action, payload)),
        );
      },
    }),
    [store, dispatch],
  );
};
