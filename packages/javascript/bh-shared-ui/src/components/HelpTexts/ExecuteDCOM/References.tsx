// Copyright 2023 Specter Ops, Inc.
//
// Licensed under the Apache License, Version 2.0
// you may not use this file except in compliance with the License.
// You may obtain a copy of the License at
//
//     http://www.apache.org/licenses/LICENSE-2.0
//
// Unless required by applicable law or agreed to in writing, software
// distributed under the License is distributed on an "AS IS" BASIS,
// WITHOUT WARRANTIES OR CONDITIONS OF ANY KIND, either express or implied.
// See the License for the specific language governing permissions and
// limitations under the License.
//
// SPDX-License-Identifier: Apache-2.0

import { Box, Link } from '@mui/material';
import React, { FC } from 'react';
import {
    edgeTypeToMitreTechnique,
    formatMitreTechniqueLabel,
    getMitreTechniqueUrl,
} from '../../../utils/mitreAttackMappings';

const References: FC = () => {
    const mitreReferences = edgeTypeToMitreTechnique['ExecuteDCOM'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://enigma0x3.net/2017/01/05/lateral-movement-using-the-mmc20-application-com-object/',
            link: 'https://enigma0x3.net/2017/01/05/lateral-movement-using-the-mmc20-application-com-object/',
        },
        {
            label: 'https://enigma0x3.net/2017/01/23/lateral-movement-via-dcom-round-2/',
            link: 'https://enigma0x3.net/2017/01/23/lateral-movement-via-dcom-round-2/',
        },
        {
            label: 'https://enigma0x3.net/2017/09/11/lateral-movement-using-excel-application-and-dcom/',
            link: 'https://enigma0x3.net/2017/09/11/lateral-movement-using-excel-application-and-dcom/',
        },
        {
            label: 'https://enigma0x3.net/2017/11/16/lateral-movement-using-outlooks-createobject-method-and-dotnettojscript/',
            link: 'https://enigma0x3.net/2017/11/16/lateral-movement-using-outlooks-createobject-method-and-dotnettojscript/',
        },
        {
            label: 'https://www.cybereason.com/blog/leveraging-excel-dde-for-lateral-movement-via-dcom',
            link: 'https://www.cybereason.com/blog/leveraging-excel-dde-for-lateral-movement-via-dcom ',
        },
        {
            label: 'https://www.cybereason.com/blog/dcom-lateral-movement-techniques',
            link: 'https://www.cybereason.com/blog/dcom-lateral-movement-techniques',
        },
        {
            label: 'https://bohops.com/2018/04/28/abusing-dcom-for-yet-another-lateral-movement-technique/',
            link: 'https://bohops.com/2018/04/28/abusing-dcom-for-yet-another-lateral-movement-technique/',
        },
        {
            label: 'https://attack.mitre.org/wiki/Technique/T1175',
            link: 'https://attack.mitre.org/wiki/Technique/T1175',
        },
        {
            label: 'https://github.com/rvrsh3ll/Misc-Powershell-Scripts/blob/master/Invoke-DCOM.ps1',
            link: 'https://github.com/rvrsh3ll/Misc-Powershell-Scripts/blob/master/Invoke-DCOM.ps1',
        },
        {
            label: 'https://codewhitesec.blogspot.com/2018/07/lethalhta.html',
            link: 'https://codewhitesec.blogspot.com/2018/07/lethalhta.html',
        },
        {
            label: 'https://github.com/codewhitesec/LethalHTA/',
            link: 'https://github.com/codewhitesec/LethalHTA/ ',
        },
    ];
    return (
        <Box sx={{ overflowX: 'auto' }}>
            {references.map((reference) => {
                return (
                    <React.Fragment key={reference.link}>
                        <Link target='_blank' rel='noopener noreferrer' href={reference.link}>
                            {reference.label}
                        </Link>
                        <br />
                    </React.Fragment>
                );
            })}
        </Box>
    );
};

export default References;
