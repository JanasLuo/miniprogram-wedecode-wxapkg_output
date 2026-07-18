$gwx2_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx2_XC_27 || [];
function gz$gwx2_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'show']])
Z([3,'publishDrawerAppear'])
})(__WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx2_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx2_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx2_XC_27=true;
var x=['./sub-package-seller/pages/publisher/components/publish-drawer/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx2_XC_27_1()
var t3F=_n('drawer')
_rz(z,t3F,'visible',0,e,s,gg)
var e4F=_n('appear')
_rz(z,e4F,'bind:appear',1,e,s,gg)
_(t3F,e4F)
_(r,t3F)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx2_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx2_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-seller/pages/publisher/components/publish-drawer/index.wxml'] = [$gwx2_XC_27, './sub-package-seller/pages/publisher/components/publish-drawer/index.wxml'];else __wxAppCode__['sub-package-seller/pages/publisher/components/publish-drawer/index.wxml'] = $gwx2_XC_27( './sub-package-seller/pages/publisher/components/publish-drawer/index.wxml' );
	;__wxRoute = "sub-package-seller/pages/publisher/components/publish-drawer/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-seller/pages/publisher/components/publish-drawer/index.js";define("sub-package-seller/pages/publisher/components/publish-drawer/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[8822],{mUqo:function(e,t,i){var o=i("3+UJ");Component({properties:{visible:{type:Boolean,value:!1},drawerInfo:{type:Object,value:{}},key:{type:String,value:""}},data:{show:!1},observers:{visible:function(e){this.setData({show:e})}},methods:{onCancel:function(){this.setData({show:!1})},onTap:function(e){var t=e.currentTarget.dataset,i=t.action,r=t.index;"safeDrawer"===this.properties.key&&(0,o.ki)("/idleFishWechatMiniProgram.Page_Publish.pagePubTopSafePopupClk"),"1"===i?(0,o.WO)(this.properties.drawerInfo.buttonInfo[r].jumpUrl):"2"===i?(this.setData({show:!1}),this.triggerEvent("confirmAction2")):this.triggerEvent("continuePublish",{data:this.properties.drawerInfo.buttonInfo[r].skipScene})},publishDrawerAppear:function(){"getGpsExp"===this.properties.key?(0,o.Ko)("/idleFishWechatMiniProgram.Page_Publish.getGPSFailedPopupExp"):"safeDrawer"===this.properties.key&&(0,o.Ko)("/idleFishWechatMiniProgram.Page_Publish.pagePubTopSafePopupExp")}}})}},function(e){e.O(0,[9986,2993],(function(){return"mUqo",e(e.s="mUqo")})),e.O()}]);
},{isPage:false,isComponent:true,currentFile:'sub-package-seller/pages/publisher/components/publish-drawer/index.js'});require("sub-package-seller/pages/publisher/components/publish-drawer/index.js");