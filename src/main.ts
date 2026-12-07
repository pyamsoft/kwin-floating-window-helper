/*
 * Copyright 2026 pyamsoft
 *
 * Licensed under the Apache License, Version 2.0 (the "License");
 * you may not use this file except in compliance with the License.
 * You may obtain a copy of the License at:
 *
 *     http://www.apache.org/licenses/LICENSE-2.0
 *
 * Unless required by applicable law or agreed to in writing, software
 * distributed under the License is distributed on an "AS IS" BASIS,
 * WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
 * See the License for the specific language governing permissions and
 * limitations under the License.
 */

import { type KWinWorkspace } from "./kwin";

// Our package name without the full package.json import
const packageName = __PACKAGE_NAME__;

const forcePlaceWindow = function (props: {
  workspace: KWinWorkspace;
  xScale: number;
  yScale: number;
  widthScale: number;
  heightScale: number;
}) {
  const { workspace } = props;
  const win = workspace.activeWindow;

  // No window, bail
  if (!win) {
    return;
  }

  // Window is special, bail
  if (win.specialWindow) {
    return;
  }

  // Window is fullscreen, bail
  if (win.fullScreen) {
    return;
  }

  // Window cannot be placed, bail
  if (!win.moveable || !win.resizeable) {
    return;
  }

  // Grab usable area of the window's screen
  const screen = workspace.clientArea(KWin.MaximizeArea, win);
  if (!screen) {
    return;
  }

  const { xScale, yScale, widthScale, heightScale } = props;
  const left = Math.round(screen.width * xScale);
  const top = Math.round(screen.height * yScale);
  const right = Math.round(screen.width * (xScale + widthScale));
  const bottom = Math.round(screen.height * (yScale + heightScale));

  win.setMaximize(false, false);

  // Commit new geometry
  win.frameGeometry = {
    x: screen.x + left,
    y: screen.y + top,
    width: right - left,
    height: bottom - top,
  };
};

const makeShortcutId = function (id: string): string {
  return `pyamsoft-${packageName}-${id}`;
};

const registerShorcutsFullScreen = function (workspace: KWinWorkspace) {
  registerShortcut(
    makeShortcutId("maximize"),
    "Quick Tile Maximize Floating Window",
    "Meta+=",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0,
        yScale: 0,
        widthScale: 1,
        heightScale: 1,
      }),
  );
};

const registerShorcutsScreenHalves = function (workspace: KWinWorkspace) {
  registerShortcut(
    makeShortcutId("left-half"),
    "Quick Tile Floating Window to the Left",
    "Meta+Left",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0,
        yScale: 0,
        widthScale: 0.5,
        heightScale: 1,
      }),
  );

  registerShortcut(
    makeShortcutId("right-half"),
    "Quick Tile Floating Window to the Right",
    "Meta+Right",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0.5,
        yScale: 0,
        widthScale: 0.5,
        heightScale: 1,
      }),
  );

  registerShortcut(
    makeShortcutId("top-half"),
    "Quick Tile Floating Window to the Top",
    "Meta+Up",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0,
        yScale: 0,
        widthScale: 1,
        heightScale: 0.5,
      }),
  );

  registerShortcut(
    makeShortcutId("bottom-half"),
    "Quick Tile Floating Window to the Bottom",
    "Meta+Down",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0,
        yScale: 0.5,
        widthScale: 1,
        heightScale: 0.5,
      }),
  );
};

const registerShorcutsScreenQuadrants = function (workspace: KWinWorkspace) {
  registerShortcut(
    makeShortcutId("bottom-left-quadrant"),
    "Quick Tile Floating Window to the Bottom Left",
    "Meta+;",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0,
        yScale: 0.5,
        widthScale: 0.5,
        heightScale: 0.5,
      }),
  );

  registerShortcut(
    makeShortcutId("bottom-right-quadrant"),
    "Quick Tile Floating Window to the Bottom Right",
    "Meta+'",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0.5,
        yScale: 0.5,
        widthScale: 0.5,
        heightScale: 0.5,
      }),
  );

  registerShortcut(
    makeShortcutId("top-left-quadrant"),
    "Quick Tile Floating Window to the Top Left",
    "Meta+[",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0,
        yScale: 0,
        widthScale: 0.5,
        heightScale: 0.5,
      }),
  );

  registerShortcut(
    makeShortcutId("top-right-quadrant"),
    "Quick Tile Floating Window to the Top Right",
    "Meta+]",
    () =>
      forcePlaceWindow({
        workspace,
        xScale: 0.5,
        yScale: 0,
        widthScale: 0.5,
        heightScale: 0.5,
      }),
  );
};

(() => {
  const w = workspace;
  registerShorcutsFullScreen(w);
  registerShorcutsScreenHalves(w);
  registerShorcutsScreenQuadrants(w);
})();
