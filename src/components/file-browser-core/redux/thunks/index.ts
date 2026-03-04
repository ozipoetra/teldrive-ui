import { FbThunk } from "@/components/file-browser-core/types/redux.types";
import { FileHelper } from "@/components/file-browser-core/util/file-helper";
import { reduxActions } from "@/components/file-browser-core/redux/reducers";
import { selectors } from "@/components/file-browser-core/redux/selectors";

export const reduxThunks = {
  selectRange:
    (params: {
      rangeStart: number;
      rangeEnd: number;
      reset?: boolean;
    }): FbThunk =>
    (dispatch, getState) => {
      const state = getState();
      if (state.disableSelection) return;
      const displayFileIds = selectors.getDisplayFileIds(state);
      const fileIdsToSelect = displayFileIds
        .slice(params.rangeStart, params.rangeEnd + 1)
        .filter(
          (id) => id && FileHelper.isSelectable(state.fileMap[id]),
        ) as string[];
      dispatch(
        reduxActions.selectFiles({
          fileIds: fileIdsToSelect,
          reset: !!params.reset,
        }),
      );
    },
};
