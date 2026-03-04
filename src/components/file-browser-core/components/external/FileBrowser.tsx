import React, { type ReactNode, useMemo } from "react";
import { IntlProvider } from "react-intl";
import { Provider as ReduxProvider } from "react-redux";
import { useFbStore } from "@/components/file-browser-core/redux/store";
import type {
	FileBrowserHandle,
	FileBrowserProps,
} from "@/components/file-browser-core/types/file-browser.types";
import { defaultConfig } from "@/components/file-browser-core/util/default-config";
import { getValueOrFallback } from "@/components/file-browser-core/util/helpers";
import { useStaticValue } from "@/components/file-browser-core/util/hooks-helpers";
import { FbFormattersContext, defaultFormatters } from "@/components/file-browser-core/util/i18n";
import { FbBusinessLogic } from "@/components/file-browser-core/components/internal/FbBusinessLogic";
import { FbPresentationLayer } from "@/components/file-browser-core/components/internal/FbPresentationLayer";

export const FileBrowser = React.forwardRef<
	FileBrowserHandle,
	FileBrowserProps & { children?: ReactNode }
>((props, ref) => {
	const { instanceId, children } = props;

	const i18n = getValueOrFallback(props.i18n, defaultConfig.i18n);

	const formatters = useMemo(
		() => ({ ...defaultFormatters, ...i18n?.formatters }),
		[i18n],
	);

	const fBInstanceId = useStaticValue(() => instanceId ?? crypto.randomUUID());

	const store = useFbStore(fBInstanceId);

	const fBComps = (
		<>
			<FbBusinessLogic ref={ref} {...props} />
			<FbPresentationLayer>{children}</FbPresentationLayer>
		</>
	);

	return (
		<IntlProvider locale="en" defaultLocale="en" {...i18n}>
			<FbFormattersContext.Provider value={formatters}>
				<ReduxProvider store={store}>{fBComps}</ReduxProvider>
			</FbFormattersContext.Provider>
		</IntlProvider>
	);
});
FileBrowser.displayName = "FileBrowser";
