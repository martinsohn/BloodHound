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
    const mitreReferences = edgeTypeToMitreTechnique['AdminTo'] || [];
    const references = [
        ...mitreReferences.map((technique) => ({
            label: formatMitreTechniqueLabel(technique),
            link: getMitreTechniqueUrl(technique.techniqueID),
        })),
        {
            label: 'https://attack.mitre.org/wiki/Lateral_Movement',
            link: 'https://attack.mitre.org/wiki/Lateral_Movement',
        },
        {
            label: 'http://blog.gentilkiwi.com/mimikatz',
            link: 'http://blog.gentilkiwi.com/mimikatz',
        },
        {
            label: 'https://github.com/gentilkiwi/mimikatz',
            link: 'https://github.com/gentilkiwi/mimikatz',
        },
        {
            label: 'https://adsecurity.org/?page_id=1821',
            link: 'https://adsecurity.org/?page_id=1821',
        },
        {
            label: 'https://attack.mitre.org/wiki/Credential_Access',
            link: 'https://attack.mitre.org/wiki/Credential_Access',
        },
        {
            label: 'https://www.exploit-db.com/docs/english/13054-security-implications-of-windows-access-tokens.pdf',
            link: 'https://www.exploit-db.com/docs/english/13054-security-implications-of-windows-access-tokens.pdf',
        },
        {
            label: 'https://github.com/PowerShellMafia/PowerSploit/blob/master/Exfiltration/Invoke-TokenManipulation.ps1',
            link: 'https://github.com/PowerShellMafia/PowerSploit/blob/master/Exfiltration/Invoke-TokenManipulation.ps1',
        },
        {
            label: 'https://attack.mitre.org/wiki/Technique/T1134',
            link: 'https://attack.mitre.org/wiki/Technique/T1134',
        },
        {
            label: 'https://blog.netspi.com/10-evil-user-tricks-for-bypassing-anti-virus/',
            link: 'https://blog.netspi.com/10-evil-user-tricks-for-bypassing-anti-virus/',
        },
        {
            label: 'https://www.blackhillsinfosec.com/bypass-anti-virus-run-mimikatz/',
            link: 'https://www.blackhillsinfosec.com/bypass-anti-virus-run-mimikatz/',
        },
        {
            label: 'https://blog.cobaltstrike.com/2017/06/23/opsec-considerations-for-beacon-commands/',
            link: 'https://blog.cobaltstrike.com/2017/06/23/opsec-considerations-for-beacon-commands/',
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
