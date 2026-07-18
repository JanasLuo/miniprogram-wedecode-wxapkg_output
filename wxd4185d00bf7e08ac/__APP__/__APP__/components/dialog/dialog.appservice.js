$gwx_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_0 || [];
function gz$gwx_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'rootPortalSupported']])
Z([[9],[[9],[[9],[[8],'show',[[7],[3,'show']]],[[8],'topNum',[[7],[3,'topNum']]]],[[8],'config',[[7],[3,'config']]]],[[8],'imageCDNPath',[[7],[3,'imageCDNPath']]]])
Z([3,'layout'])
Z(z[1])
Z(z[2])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_0=true;
var x=['./components/dialog/dialog.wxml','./layout.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_0_1()
var hG=e_[x[0]].i
_ai(hG,x[1],e_,x[0],1,1)
var oH=_v()
_(r,oH)
if(_oz(z,0,e,s,gg)){oH.wxVkey=1
var cI=_v()
_(oH,cI)
var oJ=_oz(z,2,e,s,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,1,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],2,60)
}
else{oH.wxVkey=2
var tM=_v()
_(oH,tM)
var eN=_oz(z,4,e,s,gg)
var bO=_gd(x[0],eN,e_,d_)
if(bO){
var oP=_1z(z,3,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[0],4,22)
}
oH.wxXCkey=1
hG.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/dialog/dialog.wxml'] = [$gwx_XC_0, './components/dialog/dialog.wxml'];else __wxAppCode__['components/dialog/dialog.wxml'] = $gwx_XC_0( './components/dialog/dialog.wxml' );
	;__wxRoute = "components/dialog/dialog";__wxRouteBegin = true;__wxAppCurrentFile__="components/dialog/dialog.js";define("components/dialog/dialog.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/slicedToArray");require("../../@babel/runtime/helpers/Objectentries");var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../@babel/runtime/helpers/objectSpread2"),a=require("./config.js"),i=require("../../utils/util.js"),o=require("../../constants/common/index.js"),s=require("../../config/hosts.js");Component({externalClasses:["dialog-class"],options:{multipleSlots:!0,addGlobalClass:!0},data:{rootPortalSupported:!1,show:!1,topNum:-1,config:n({},a.config),imageCDNPath:s.imageCDNPath},lifetimes:{attached:function(){this.setData({rootPortalSupported:(0,i.supportVersion)(o.VERSION_MAP.ROOT_PORTAL)})}},methods:{tapModle:function(){this.data.config.lock||this.hide()},hide:function(){this.close(),this.data.config.cancel()},show:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};wx.setPageStyle({style:{overflow:"hidden"}}),this.setData({show:!0,topNum:-1,config:this.transParam(e,["content","imgList","button"])})},wrapHandler:function(e){var n=this,a=!(arguments.length>1&&void 0!==arguments[1])||arguments[1];return r(t().mark((function r(){var i,o,s,c=arguments;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:for(t.prev=0,i=c.length,o=new Array(i),s=0;s<i;s++)o[s]=c[s];if(!a){t.next=7;break}n.close(),e([].concat(o)),t.next=11;break;case 7:return t.next=9,e([].concat(o));case 9:t.sent&&n.close();case 11:t.next=16;break;case 13:t.prev=13,t.t0=t.catch(0),console.error("/components/dialog/dialog 组件执行 handler 失败：",t.t0);case 16:case"end":return t.stop()}}),r,null,[[0,13]])})))},simpleTransCssObjectToStr:function(t){if("string"==typeof t)return t;return Object.entries(t).reduce((function(t,r){var n,a=e(r,2),i=a[0],o=a[1];return t+="".concat((n=i,n.replace(/[A-Z]/g,(function(e){return"-".concat(e.toLowerCase())}))),": ").concat(o,";")}),"")},transBtn:function(e){var t=this,r=e.button;return r=r&&r.length>0?r.slice(0,2).map((function(r,n){if(!r)return!1;if("string"==typeof r){var i=[a.BTN_THEME.LIGHT,a.BTN_THEME.PRIMARY],o=[e.cancel,e.confirm],s=[!0,!e.keepVisible];return{text:r,theme:i[n],style:"",bubble:"",immediate:s[n],handler:t.wrapHandler(o[n],s[n])}}var c=[a.BTN_THEME.LIGHT,a.BTN_THEME.PRIMARY,a.BTN_THEME.BLACK],l=r.immediate,u=void 0===l||l;return c.includes(r.theme)||(r.theme="primary"),r.style=t.simpleTransCssObjectToStr(r.style||""),r.handler&&(r.handler=t.wrapHandler(r.handler,u)),r})):[],e.button=r,e},transParam:function(e,t){var r=n(n({},a.config),e);return t.forEach((function(e){Array.isArray(r[e])||(r[e]="button"===e?["",r[e]]:[r[e]])})),this.transBtn(r),r},close:function(){wx.setPageStyle({style:{overflow:"visible"}}),this.setData({show:!1,topNum:0})},handleButtonClick:function(e){var t=e.target.dataset.btnidx,r=this.data.config.button[t].handler;r&&r()},clickRightCloseBtn:function(){this.hide(),this.triggerEvent("right-close")}}});
},{isPage:false,isComponent:true,currentFile:'components/dialog/dialog.js'});require("components/dialog/dialog.js");