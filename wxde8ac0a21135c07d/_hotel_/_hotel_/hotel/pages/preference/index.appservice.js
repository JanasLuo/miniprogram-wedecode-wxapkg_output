$gwx35_XC_213=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx35_XC_213 || [];
function gz$gwx35_XC_213_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx35_XC_213_1)return __WXML_GLOBAL__.ops_cached.$gwx35_XC_213_1
__WXML_GLOBAL__.ops_cached.$gwx35_XC_213_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'preference'])
Z([[7],[3,'note']])
Z([[7],[3,'showInput']])
})(__WXML_GLOBAL__.ops_cached.$gwx35_XC_213_1);return __WXML_GLOBAL__.ops_cached.$gwx35_XC_213_1
}
__WXML_GLOBAL__.ops_set.$gwx35_XC_213=z;
__WXML_GLOBAL__.ops_init.$gwx35_XC_213=true;
var x=['./hotel/pages/preference/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx35_XC_213_1()
var oXMC=_n('view')
_rz(z,oXMC,'class',0,e,s,gg)
var lYMC=_v()
_(oXMC,lYMC)
if(_oz(z,1,e,s,gg)){lYMC.wxVkey=1
}
var aZMC=_v()
_(oXMC,aZMC)
if(_oz(z,2,e,s,gg)){aZMC.wxVkey=1
}
var t1MC=_n('htasComponent')
_(oXMC,t1MC)
lYMC.wxXCkey=1
aZMC.wxXCkey=1
_(r,oXMC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx35_XC_213";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx35_XC_213();	if (__vd_version_info__.delayedGwx) __wxAppCode__['hotel/pages/preference/index.wxml'] = [$gwx35_XC_213, './hotel/pages/preference/index.wxml'];else __wxAppCode__['hotel/pages/preference/index.wxml'] = $gwx35_XC_213( './hotel/pages/preference/index.wxml' );
	;__wxRoute = "hotel/pages/preference/index";__wxRouteBegin = true;__wxAppCurrentFile__="hotel/pages/preference/index.js";define("hotel/pages/preference/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("hotel",{privacyMode:!0}),t=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../npm/@nibfe/hotel-mini-programs-nifty/dist/nifty.esm-bundler.js");(0,require("../../npm/@nibfe/hotel-mini-programs-sdk/dist/sdk.esm-bundler.js").monitorPage)({data:{note:"",preferList:[],multipreferList:[],showInput:!1,inputHint:"",inputValue:"",maxLength:100},onLoad:function(e){var t;try{t=JSON.parse(decodeURIComponent(e.data))}catch(e){return}this.initData(t)},initData:function(e){var t=e||{},i=t.ItemList,a=t.NoteItemList,n=t.Note,r=t.SupportAdditionalNotes,s=t.AdditionalNoteHint,u=t.inputValue;Array.isArray(i)&&i.length>0&&i.map((function(e){null!=e&&e.List&&e.List.map((function(e){e.checked=e.DefaultCheck}))})),this.setData({preferList:i||[],multipreferList:a||[],note:n,showInput:r,inputHint:s,inputValue:u||""})},selectRadioItem:function(e){var t=e.currentTarget.dataset,i=t.groupindex,a=t.index,n=t.required,r=this.data.preferList[i].List[a];this.data.preferList[i].List.forEach((function(e,t){t!==a&&(e.checked=!1)})),r.checked=!!n||!r.checked,this.setData({preferList:this.data.preferList})},selectMutilItem:function(e){var t=e.currentTarget.dataset.index,i=this.data.multipreferList[t];i.checked=!i.checked,this.setData({multipreferList:this.data.multipreferList})},onInput:function(t){var i=t.detail.value;(null==i?void 0:i.length)>=this.data.maxLength&&e.showToast({title:"已达到字数限制",icon:"none",duration:1e3}),this.setData({inputValue:i})},confirm:function(){var e=this.getPreferResult(),t=e.preferText,a=e.requestData;i.Nifty.Core.navigate.setResult({preferText:t,requestData:a}),i.Nifty.Core.navigate.navigateBack()},getPreferResult:function(){var e="",t={special_request_additional_notes:"",special_request_ids:"",special_request_note_codes:"",userSelected:{}},i=[],a=[],n=this.data.preferList;n&&n.map((function(e){e&&e.List&&e.List.map((function(e){e.checked&&i.push(e)}))}));var r=this.data.multipreferList;r&&r.map((function(e){(null==e?void 0:e.checked)&&a.push(e)}));var s=i.concat(a),u=this.data.inputValue;if(s.map((function(t,i){e+=t.Desc,i!==s.length-1&&(e+=",")})),u){var o=e+","+u;e=0===s.length?u:o}if(e||(e="无"),i.length>0){var d="";i.map((function(e,t){d+=e.Id,t!==i.length-1&&(d+=",")})),t.special_request_ids=d}if(a.length>0){var c="";a.map((function(e,t){c+=e.Code,t!==a.length-1&&(c+=",")})),t.special_request_note_codes=c}u&&(t.special_request_additional_notes=u);var p=this.data;return t.userSelected=p,{preferText:e,requestData:t}}},t);
},{isPage:true,isComponent:true,currentFile:'hotel/pages/preference/index.js'});require("hotel/pages/preference/index.js");