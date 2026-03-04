import React, { type ReactElement, useMemo } from "react";

import { FbActions } from "@/components/file-browser-core/action-definitions/index";
import { useFolderChainItems } from "./FileNavbar-hooks";
import { FolderChainButton } from "./FolderChainButton";
import { SmartToolbarButton } from "./ToolbarButton";
import { Dropdown, DropdownItem, DropdownMenu, DropdownTrigger, Button } from "@/components/ui";
import { scrollbarClasses } from "@/components/file-browser-core/util/classes";
import type { Nilable } from "tsdef";
import clsx from "clsx";
import { FbIcon } from "./FbIcon";
import { FbIconName } from "@/components/file-browser-core/util/enums";

interface FileNavbarProps {
  breakpoint?: Nilable<string>;
  className?: string;
}

const maxItems: Record<string, number> = {
  xs: 2,
  sm: 3,
  md: 4,
  lg: 5,
};

export const FileNavbar = React.memo(
  ({ breakpoint, className }: FileNavbarProps) => {
    const folderChainItems = useFolderChainItems();
    const max = maxItems[breakpoint ?? "lg"] ?? 5;

    // Determine which items to show and which to collapse
    const { visibleItems, collapsedItems } = useMemo(() => {
      if (folderChainItems.length <= max) {
        return { visibleItems: folderChainItems, collapsedItems: [] };
      }
      // Show first 1 and last (max-1) items; collapse the rest
      const firstItem = folderChainItems[0];
      const lastItems = folderChainItems.slice(-(max - 1));
      const collapsedItems = folderChainItems.slice(1, folderChainItems.length - (max - 1));
      return {
        visibleItems: [firstItem, ...lastItems],
        collapsedItems,
      };
    }, [folderChainItems, max]);

    return (
      <div className={clsx("flex p-2 min-h-10 items-center", className)}>
        <SmartToolbarButton
          size="sm"
          className="cursor-pointer"
          fileActionId={FbActions.OpenParentFolder.id}
        />
        <nav className="flex items-center flex-wrap gap-1">
          {folderChainItems.length <= max ? (
            // Show all items with separators
            folderChainItems.map((item, i) => (
              <React.Fragment key={`chain-${i}`}>
                <FolderChainButton
                  first={i === 0}
                  current={i === folderChainItems.length - 1}
                  item={item}
                />
                {i < folderChainItems.length - 1 && (
                  <FbIcon icon={FbIconName.folderChainSeparator} className="size-3 opacity-50" />
                )}
              </React.Fragment>
            ))
          ) : (
            // Collapsed breadcrumb with dropdown
            <>
              <FolderChainButton
                first={true}
                current={false}
                item={folderChainItems[0]}
              />
              <FbIcon icon={FbIconName.folderChainSeparator} className="size-3 opacity-50" />
              {collapsedItems.length > 0 && (
                <>
                  <Dropdown>
                    <DropdownTrigger>
                      <Button
                        isIconOnly
                        className="min-w-6 size-6 text-inherit"
                        size="sm"
                        variant="text"
                      >
                        <FbIcon icon={FbIconName.dropdown} fixedWidth={true} />
                      </Button>
                    </DropdownTrigger>
                    <DropdownMenu
                      aria-label="folder-chain"
                      className={clsx(scrollbarClasses, "max-h-60 overflow-y-auto")}
                    >
                      {collapsedItems.map((item, index) => (
                        <DropdownItem key={index}>
                          <FolderChainButton
                            first={false}
                            current={false}
                            item={item}
                          />
                        </DropdownItem>
                      ))}
                    </DropdownMenu>
                  </Dropdown>
                  <FbIcon icon={FbIconName.folderChainSeparator} className="size-3 opacity-50" />
                </>
              )}
              {visibleItems.slice(1).map((item, i) => (
                <React.Fragment key={`visible-${i}`}>
                  <FolderChainButton
                    first={false}
                    current={i === visibleItems.slice(1).length - 1}
                    item={item}
                  />
                  {i < visibleItems.slice(1).length - 1 && (
                    <FbIcon icon={FbIconName.folderChainSeparator} className="size-3 opacity-50" />
                  )}
                </React.Fragment>
              ))}
            </>
          )}
        </nav>
      </div>
    );
  },
);
