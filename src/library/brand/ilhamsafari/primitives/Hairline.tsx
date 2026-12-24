import React from "react";import {colors} from "../tokens";export const Hairline:React.FC<{dark?:boolean}>=({dark})=><div style={{height:1,background:dark?colors.darkHairline:colors.hairline}}/>;
