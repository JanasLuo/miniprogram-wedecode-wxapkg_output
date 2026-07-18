$gwx_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_16 || [];
function gz$gwx_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'handleDrawerHide'])
Z([[7],[3,'show']])
Z([3,'10000'])
Z([3,'handleDrawerAppear'])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_16=true;
var x=['./components/guide-to-app/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_16_1()
var bAH=_mz(z,'drawer',['bind:hideDrawer',0,'visible',1,'zindex',1],[],e,s,gg)
var oBH=_n('appear')
_rz(z,oBH,'bind:appear',3,e,s,gg)
_(bAH,oBH)
_(r,bAH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/guide-to-app/index.wxml'] = [$gwx_XC_16, './components/guide-to-app/index.wxml'];else __wxAppCode__['components/guide-to-app/index.wxml'] = $gwx_XC_16( './components/guide-to-app/index.wxml' );
	;__wxRoute = "components/guide-to-app/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/guide-to-app/index.js";define("components/guide-to-app/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";(wx.mor_modules=wx.mor_modules||[]).push([[6415],{"8QA2":function(i,e,t){var n=t("3+UJ");Component({properties:{visible:{type:Boolean,value:!1},title:{type:String,value:""},desc:{type:String,value:""}},data:{show:!1},observers:{visible:function(i){var e=this;setTimeout((function(){e.setData({show:i})}),100)},title:function(i){}},methods:{handleHide:function(){this.setData({show:!1}),this.triggerEvent("hideDrawer",{})},handleDrawerHide:function(){(0,n.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkGoAppClose"),this.triggerEvent("hideDrawer",{})},handleDrawerAppear:function(){(0,n.Ko)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideExpGoApp")},handleConfirmButtonClick:function(){(0,n.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkGoApp"),this.handleHide()},handleCloseButtonClick:function(){(0,n.ki)("/idleFishWechatMiniProgram.pagePublishGuide.wxMini_pagePublishGuideClkGoAppClose"),this.handleHide()}}})}},function(i){i.O(0,[9986,2993],(function(){return"8QA2",i(i.s="8QA2")})),i.O()}]);
},{isPage:false,isComponent:true,currentFile:'components/guide-to-app/index.js'});require("components/guide-to-app/index.js");