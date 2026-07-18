$gwx103_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx103_XC_2 || [];
function gz$gwx103_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleChange'])
Z([3,'handleClose'])
Z([3,'handleFocused'])
Z([[7],[3,'isActivated']])
Z([1,true])
Z([[7],[3,'lxMCBid']])
Z([[7],[3,'lxMVBid']])
Z([3,'area'])
Z([[7],[3,'computedOptions']])
Z([[7],[3,'placeholder']])
})(__WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx103_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx103_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx103_XC_2=true;
var x=['./yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx103_XC_2_1()
var bO=_mz(z,'bdea',['bind:change',0,'bind:close',1,'bind:focused',1,'isActivated',2,'isCascade',3,'lxMCBid',4,'lxMVBid',5,'name',6,'options',7,'placeholder',8],[],e,s,gg)
_(r,bO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx103_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx103_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'] = [$gwx103_XC_2, './yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'];else __wxAppCode__['yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml'] = $gwx103_XC_2( './yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.wxml' );
	;__wxRoute = "yxgh-side-hustles/pages/index/components/list-filters/area-selector/index";__wxRouteBegin = true;__wxAppCurrentFile__="yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.js";define("yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("../../../adaptor/index.js"))&&t.__esModule?t:{default:t},r=require("../../../constant.js");function a(t){return function(t){if(Array.isArray(t))return n(t)}(t)||function(t){if("undefined"!=typeof Symbol&&null!=t[Symbol.iterator]||null!=t["@@iterator"])return Array.from(t)}(t)||function(t,e){if(t){if("string"==typeof t)return n(t,e);var r=Object.prototype.toString.call(t).slice(8,-1);return"Object"===r&&t.constructor&&(r=t.constructor.name),"Map"===r||"Set"===r?Array.from(t):"Arguments"===r||/^(?:Ui|I)nt(?:8|16|32)(?:Clamped)?Array$/.test(r)?n(t,e):void 0}}(t)||function(){throw new TypeError("Invalid attempt to spread non-iterable instance.\nIn order to be iterable, non-array objects must have a [Symbol.iterator]() method.")}()}function n(t,e){(null==e||e>t.length)&&(e=t.length);for(var r=0,a=new Array(e);r<e;r++)a[r]=t[r];return a}e.default.Component({options:{virtualHost:!0},properties:{districtData:{type:Array,value:[]},isActivated:{type:Boolean,value:!1},placeholder:{type:String,value:""}},data:{placeholder:"全城",computedOptions:[],lxMVBid:r.LX_CONFIG.SKU_LIST.FILTER_MV_BID,lxMCBid:r.LX_CONFIG.SKU_LIST.FILTER_MC_BID},methods:{handleClose:function(){this.triggerEvent("close")},handleFocused:function(t){var e=t.detail.filterId;this.triggerEvent("focused",{filterId:e})},handleChange:function(t){var e=t.detail,r=(e.value,e.context),a=r[0]&&r[0].value,n=r[1]&&r[1].value;this.triggerEvent("change",{districtId:a||"",areaId:n||""})}},observers:{districtData:function(t){if(Array.isArray(t)){var e=t.map((function(t){var e=t||{},r=e.districtId,n=e.districtName,i=e.bizAreas,o=[{label:"全部"+n,value:""}],l=Array.isArray(i)?i.map((function(t){return{label:t&&t.bizAreaName,value:t&&t.bizAreaId}})):[];return{label:n,value:r,children:Array.isArray(i)?[].concat(o,a(l)):void 0}}));this.setData({computedOptions:[].concat([{label:"全城",value:""}],a(e))})}}}});
},{isPage:false,isComponent:true,currentFile:'yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.js'});require("yxgh-side-hustles/pages/index/components/list-filters/area-selector/index.js");