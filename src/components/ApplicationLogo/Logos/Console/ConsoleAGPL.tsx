// This file is part of MinIO Design System
// Copyright (c) 2022 MinIO, Inc.
// OpenBucket rebrand (c) 2026 OpenBucket Contributors.
//
// This program is free software: you can redistribute it and/or modify
// it under the terms of the GNU Affero General Public License as published by
// the Free Software Foundation, either version 3 of the License, or
// (at your option) any later version.
//
// This program is distributed in the hope that it will be useful,
// but WITHOUT ANY WARRANTY; without even the implied warranty of
// MERCHANTABILITY or FITNESS FOR A PARTICULAR PURPOSE.  See the
// GNU Affero General Public License for more details.
//
// You should have received a copy of the GNU Affero General Public License
// along with this program.  If not, see <http://www.gnu.org/licenses/>.

import React, { FC, SVGProps } from "react";
import LogoBase from "../LogoBase/LogoBase";
import { LogoBaseProps } from "../LogoBase/LogoBase.types";

const ConsoleAGPL: FC<SVGProps<any> & LogoBaseProps> = ({
  inverse,
  onClick,
}) => {
  return (
    <LogoBase viewBox="0 0 230 42" inverse={inverse} onClick={onClick}>
      {/* bucket mark */}
      <g className={"minioSection"}>
        <rect x="2" y="5" width="36" height="5" rx="2.5" />
        <path d="M5.5 13 L34.5 13 L31 36 a3 3 0 0 1 -3 2.5 L12 38.5 a3 3 0 0 1 -3 -2.5 Z" />
      </g>
      <text
        x="46"
        y="26"
        className={"minioApplicationName"}
        style={{
          fontFamily: "Inter, 'Helvetica Neue', Arial, sans-serif",
          fontWeight: 700,
          fontSize: "22px",
        }}
      >
        OpenBucket
      </text>
      <text
        x="47"
        y="39"
        className={"minioApplicationName"}
        style={{
          fontFamily: "Inter, 'Helvetica Neue', Arial, sans-serif",
          fontWeight: 400,
          fontSize: "10px",
          letterSpacing: "5px",
          opacity: 0.7,
        }}
      >
        CONSOLE
      </text>
    </LogoBase>
  );
};

export default ConsoleAGPL;
