$gwx_XC_82=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_82 || [];
function gz$gwx_XC_82_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_82_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_82_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_82_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([[7],[3,'closeOnClickOverlay']])
Z([3,'dialog'])
Z([[7],[3,'show']])
Z([[7],[3,'zIndex']])
Z([[7],[3,'showCloseBtn']])
Z(z[0])
Z([3,'dialog__close'])
Z([3,'/miniprogram/activity/groupPurchasing/icon-close-2.png'])
Z([[7],[3,'emojiName']])
Z([a,[3,'/miniprogram/activity/groupPurchasing/emoji-'],z[9],[3,'.webp']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_82_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_82_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_82=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_82=true;
var x=['./pages/activity/buyTenGiveOne/components/Dialog/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_82_1()
var xST=_mz(z,'van-popup',['lockScroll',-1,'bind:close',0,'closeOnClickOverlay',1,'customClass',1,'show',2,'zIndex',3],[],e,s,gg)
var oTT=_v()
_(xST,oTT)
if(_oz(z,5,e,s,gg)){oTT.wxVkey=1
var cVT=_mz(z,'view',['bind:tap',6,'class',1],[],e,s,gg)
var hWT=_n('oss-image')
_rz(z,hWT,'url',8,e,s,gg)
_(cVT,hWT)
_(oTT,cVT)
}
var fUT=_v()
_(xST,fUT)
if(_oz(z,9,e,s,gg)){fUT.wxVkey=1
var oXT=_n('oss-image')
_rz(z,oXT,'url',10,e,s,gg)
_(fUT,oXT)
}
oTT.wxXCkey=1
oTT.wxXCkey=3
fUT.wxXCkey=1
fUT.wxXCkey=3
_(r,xST)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_82";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_82();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/activity/buyTenGiveOne/components/Dialog/index.wxml'] = [$gwx_XC_82, './pages/activity/buyTenGiveOne/components/Dialog/index.wxml'];else __wxAppCode__['pages/activity/buyTenGiveOne/components/Dialog/index.wxml'] = $gwx_XC_82( './pages/activity/buyTenGiveOne/components/Dialog/index.wxml' );
	;__wxRoute = "pages/activity/buyTenGiveOne/components/Dialog/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/activity/buyTenGiveOne/components/Dialog/index.js";define("pages/activity/buyTenGiveOne/components/Dialog/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{addGlobalClass:!0},properties:{show:Boolean,emojiName:String,title:String,message:String,confirmButtonText:String,showCloseBtn:{type:Boolean,value:!0},closeOnClickOverlay:{type:Boolean,value:!1},zIndex:{type:Number,value:3100}},data:{callback:null,beforeClose:null},methods:{onConfirm:function(){var e=this.data,t=e.callback,o=e.beforeClose;t&&t("confirm",this),o&&!o(this)||this.setData({show:!1})},onClose:function(){this.setData({show:!1}),this.triggerEvent("close")}}});
},{isPage:false,isComponent:true,currentFile:'pages/activity/buyTenGiveOne/components/Dialog/index.js'});require("pages/activity/buyTenGiveOne/components/Dialog/index.js");