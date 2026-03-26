import { identityBlock } from "@/blocks/identityBlock"
import { contactBlock } from "@/blocks/contactBlock"
import { socialBlock } from "@/blocks/socialBlock"

const professionalSoft = (data = {}) => `
<table cellpadding="0" cellspacing="0" width="100%" style="font-family:Arial, sans-serif;">
<tr>
<td align="center">

<table cellpadding="0" cellspacing="0" width="100%" style="
  max-width:640px;
  background:#ffffff;
  border-radius:8px;
">

<tr>
<td style="padding:14px 16px;">

<table width="100%">
<tr>


<td style="width:65%; vertical-align:top; padding-right:12px;">
  <div style="color:#1f2937;">
    ${identityBlock(data)}
  </div>
</td>


<td style="width:35%; text-align:right; vertical-align:top;">
  ${socialBlock(data)}
</td>

</tr>
</table>


<div style="
  height:2px;
  background:#eab308;
  margin:8px 0 10px;
"></div>

<table width="100%">
<tr>


<td style="width:65%; vertical-align:top;">
  <div style="
    font-size:13px;
    color:#444;
    line-height:1.6;
  ">
    ${contactBlock(data)}
  </div>
</td>


<td style="width:35%; vertical-align:top; text-align:center;">

  <table width="100%">
    

    ${data.image ? `
    <tr>
      <td align="center" style="padding-bottom:6px;">
        <img 
          src="${data.image}" 
          width="70"
          height="70"
          style="
            border-radius:10px;
            object-fit:cover;
            display:block;
          "
        />
      </td>
    </tr>
    ` : ""}


    ${data.logo ? `
    <tr>
      <td align="center">
        <img 
          src="${data.logo}" 
          width="60"
          style="
            object-fit:contain;
            display:block;
          "
        />
      </td>
    </tr>
    ` : ""}

  </table>

</td>

</tr>
</table>



</td>
</tr>

</table>

</td>
</tr>
</table>
`

export default professionalSoft