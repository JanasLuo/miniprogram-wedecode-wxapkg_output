$gwx52_XC_118=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
var e_={}
if(typeof(global.entrys)==='undefined')global.entrys={};e_=global.entrys;
var d_={}
if(typeof(global.defines)==='undefined')global.defines={};d_=global.defines;
var f_={}
if(typeof(global.modules)==='undefined')global.modules={};f_=global.modules || {};
var p_={}
__WXML_GLOBAL__.ops_cached = __WXML_GLOBAL__.ops_cached || {}
__WXML_GLOBAL__.ops_set = __WXML_GLOBAL__.ops_set || {};
__WXML_GLOBAL__.ops_init = __WXML_GLOBAL__.ops_init || {};
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_118 || [];
function gz$gwx52_XC_118_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_118_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_118_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_118_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preference'])
Z([[7],[3,'note']])
Z([[7],[3,'showInput']])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_118_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_118_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_118=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_118=true;
var x=['./oversea-hotel/pages/preference/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_118_1()
var aHZ=_n('view')
_rz(z,aHZ,'class',0,e,s,gg)
var tIZ=_v()
_(aHZ,tIZ)
if(_oz(z,1,e,s,gg)){tIZ.wxVkey=1
}
var eJZ=_v()
_(aHZ,eJZ)
if(_oz(z,2,e,s,gg)){eJZ.wxVkey=1
}
tIZ.wxXCkey=1
eJZ.wxXCkey=1
_(r,aHZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_118";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
try{
main(env,{},root,global);
_tsd(root)
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_118();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/pages/preference/index.wxml'] = [$gwx52_XC_118, './oversea-hotel/pages/preference/index.wxml'];else __wxAppCode__['oversea-hotel/pages/preference/index.wxml'] = $gwx52_XC_118( './oversea-hotel/pages/preference/index.wxml' );
	;__wxRoute = "oversea-hotel/pages/preference/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/pages/preference/index.js";define("oversea-hotel/pages/preference/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=require("../../services/router"),i=require("../../services/app"),a=(t=require("../../utils/bridge"))&&t.__esModule?t:{default:t},r=require("../../utils/monitor-page");var n={data:{note:"",preferList:[],multipreferList:[],showInput:!1,inputHint:"",inputValue:"",maxLength:100},onLoad:function(t){var i;try{i=JSON.parse(t.data)}catch(t){return void(0,e.navigateBack)()}this.initData(i)},initData:function(t){var e=(null==t?void 0:t.ItemList)||[],i=(null==t?void 0:t.NoteItemList)||[];e.map((function(t){(null==t?void 0:t.List)&&t.List.map((function(t){t.checked=t.DefaultCheck}))})),i.map((function(t){t.checked=!1})),this.setData({preferList:e||[],multipreferList:i||[],note:t.Note,showInput:t.SupportAdditionalNotes,inputHint:t.AdditionalNoteHint})},selectRadioItem:function(t){var e=t.currentTarget.dataset,i=e.groupindex,a=e.index,r=e.required,n=this.data.preferList[i].List[a];this.data.preferList[i].List.forEach((function(t,e){e!==a&&(t.checked=!1)})),n.checked=!!r||!n.checked,this.setData({preferList:this.data.preferList})},selectMutilItem:function(t){var e=t.currentTarget.dataset.index,i=this.data.multipreferList[e];i.checked=!i.checked,this.setData({multipreferList:this.data.multipreferList})},onInput:function(t){var e=t.detail.value;(null==e?void 0:e.length)>=this.data.maxLength&&a.default.invoke("showToast",{title:"已达到字数限制",icon:"none",duration:1e3}),this.setData({inputValue:e})},confirm:function(){this.setResult(),(0,e.navigateBack)()},setResult:function(){var t=this.getPreferResult(),e=t.preferText,a=t.requestData;(0,i.updateAppData)({preferenceConfirm:!0,preferenceData:{preferText:e,requestData:a}})},getPreferResult:function(){var t="",e={special_request_additional_notes:"",special_request_ids:"",special_request_note_codes:""},i=[],a=[],r=this.data.preferList;r&&r.map((function(t){t&&t.List&&t.List.map((function(t){t.checked&&i.push(t)}))}));var n=this.data.multipreferList;n&&n.map((function(t){(null==t?void 0:t.checked)&&a.push(t)}));var s=i.concat(a),u=this.data.inputValue;if(s.map((function(e,i){t+=e.Desc,i!==s.length-1&&(t+=",")})),u){var o=t+","+u;t=0===s.length?u:o}if(t||(t="无"),i.length>0){var c="";i.map((function(t,e){c+=t.Id,e!==i.length-1&&(c+=",")})),e.special_request_ids=c}if(a.length>0){var d="";a.map((function(t,e){d+=t.Code,e!==a.length-1&&(d+=",")})),e.special_request_note_codes=d}return u&&(e.special_request_additional_notes=u),{preferText:t,requestData:e}}};(0,r.monitorAppPage)(n);
},{isPage:true,isComponent:true,currentFile:'oversea-hotel/pages/preference/index.js'});require("oversea-hotel/pages/preference/index.js");