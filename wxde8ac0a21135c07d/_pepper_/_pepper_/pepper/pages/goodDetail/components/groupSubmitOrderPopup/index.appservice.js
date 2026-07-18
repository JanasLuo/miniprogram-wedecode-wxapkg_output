$gwx46_XC_74=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx46_XC_74 || [];
function gz$gwx46_XC_74_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx46_XC_74_1)return __WXML_GLOBAL__.ops_cached.$gwx46_XC_74_1
__WXML_GLOBAL__.ops_cached.$gwx46_XC_74_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'updateGroupSubmitOrderPopup'])
Z(z[0])
Z(z[0])
Z([[7],[3,'isShowGroupSubmitOrderPopup']])
Z(z[3])
Z([3,'group-submit-order-box'])
Z([3,'group-submit-order-icon'])
Z([3,'https://p0.meituan.net/travelcube/28aa1762d40dc52abf17dd9ec058f8462553.png'])
Z([3,'group-submit-order-icon group-submit-order-icon-reverse'])
Z(z[7])
})(__WXML_GLOBAL__.ops_cached.$gwx46_XC_74_1);return __WXML_GLOBAL__.ops_cached.$gwx46_XC_74_1
}
__WXML_GLOBAL__.ops_set.$gwx46_XC_74=z;
__WXML_GLOBAL__.ops_init.$gwx46_XC_74=true;
var x=['./pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx46_XC_74_1()
var cBKB=_mz(z,'bottom-popup',['isRightCloseIcon',-1,'isShowBtn',-1,'isTapMaskClose',-1,'scrollView',-1,'bindonClose',0,'bindonConfirm',1,'bindonTouchDown',1,'isPopupShow',2],[],e,s,gg)
var hCKB=_v()
_(cBKB,hCKB)
if(_oz(z,4,e,s,gg)){hCKB.wxVkey=1
var oDKB=_n('view')
_rz(z,oDKB,'class',5,e,s,gg)
var cEKB=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(oDKB,cEKB)
var oFKB=_mz(z,'image',['class',8,'src',1],[],e,s,gg)
_(oDKB,oFKB)
_(hCKB,oDKB)
}
hCKB.wxXCkey=1
hCKB.wxXCkey=3
_(r,cBKB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx46_XC_74";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx46_XC_74();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.wxml'] = [$gwx46_XC_74, './pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.wxml'];else __wxAppCode__['pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.wxml'] = $gwx46_XC_74( './pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.wxml' );
	;__wxRoute = "pepper/pages/goodDetail/components/groupSubmitOrderPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.js";define("pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{isShowGroupSubmitOrderPopup:{type:Boolean,value:!1},isJoinGroup:{type:Boolean,value:!1}},methods:{updateGroupSubmitOrderPopup:function(){this.triggerEvent("updateGroupSubmitOrderPopup")},groupOrderSubmitPopupBtnClick:function(){this.triggerEvent("groupOrderSubmitPopupBtnClick")}}});
},{isPage:false,isComponent:true,currentFile:'pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.js'});require("pepper/pages/goodDetail/components/groupSubmitOrderPopup/index.js");