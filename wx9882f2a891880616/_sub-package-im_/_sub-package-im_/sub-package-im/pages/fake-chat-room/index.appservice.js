$gwx1_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_31 || [];
function gz$gwx1_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pages-fake-room-container'])
Z([[2,'?:'],[[6],[[7],[3,'fakeHeadData']],[3,'nick']],[[6],[[7],[3,'fakeHeadData']],[3,'nick']],[1,'']])
Z([[7],[3,'showLoadingPage']])
Z([3,'handleSenderClick'])
Z([3,'header'])
Z([[7],[3,'fakeHeadData']])
Z([3,'toRealChatRoom'])
Z([1,false])
Z([[7],[3,'isShowLogin']])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_31=true;
var x=['./sub-package-im/pages/fake-chat-room/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_31_1()
var oLK=_n('view')
_rz(z,oLK,'class',0,e,s,gg)
var oNK=_n('navbar')
_rz(z,oNK,'title',1,e,s,gg)
_(oLK,oNK)
var cMK=_v()
_(oLK,cMK)
if(_oz(z,2,e,s,gg)){cMK.wxVkey=1
}
else{cMK.wxVkey=2
var lOK=_mz(z,'head-info',['bind:showHalfScreenLogin',3,'id',1,'voData',2],[],e,s,gg)
_(cMK,lOK)
}
var aPK=_mz(z,'half-screen-login',['bind:loginSuccess',6,'isNeedRefresh',1,'showLogin',2],[],e,s,gg)
_(oLK,aPK)
cMK.wxXCkey=1
cMK.wxXCkey=3
_(r,oLK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['sub-package-im/pages/fake-chat-room/index.wxml'] = [$gwx1_XC_31, './sub-package-im/pages/fake-chat-room/index.wxml'];else __wxAppCode__['sub-package-im/pages/fake-chat-room/index.wxml'] = $gwx1_XC_31( './sub-package-im/pages/fake-chat-room/index.wxml' );
	;__wxRoute = "sub-package-im/pages/fake-chat-room/index";__wxRouteBegin = true;__wxAppCurrentFile__="sub-package-im/pages/fake-chat-room/index.js";define("sub-package-im/pages/fake-chat-room/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../mor.i.js"),(wx.mor_modules=wx.mor_modules||[]).push([[4828],{NhGN:function(e,a,t){var i=t("BDsD"),o=t("3+UJ");Page({data:{showLoadingPage:!1,isIphoneX:o.OB.isIphoneX,fakeHeadData:{},isShowLogin:!0},onLoad:function(){return(0,i.mG)(this,void 0,void 0,(function(){var e;return(0,i.Jh)(this,(function(a){switch(a.label){case 0:return this.setData({showLoadingPage:!0}),[4,o.tO.get(o.rT,!1)];case 1:return(e=a.sent())&&0!==Object.keys(e).length?this.setData({fakeHeadData:e,showLoadingPage:!1}):(wx.showToast({title:"闲鱼走神了，请稍后再试～",icon:"none"}),wx.navigateBack()),[2]}}))}))},handleSenderClick:function(){this.setData({isShowLogin:!0})},toRealChatRoom:function(){var e="/sub-package-im/pages/chat-room/index?itemId="+this.data.fakeHeadData.itemId+"&peerUserId="+this.data.fakeHeadData.sellerId;o.EA.$getUserId()===this.data.fakeHeadData.sellerId?(0,o.WO)("/pages/item-detail/index?id="+this.data.fakeHeadData.itemId+"&formScene=fakeChatRoom"):wx.redirectTo({url:e})}})}},function(e){e.O(0,[9986,2993],(function(){return"NhGN",e(e.s="NhGN")})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'sub-package-im/pages/fake-chat-room/index.js'});require("sub-package-im/pages/fake-chat-room/index.js");