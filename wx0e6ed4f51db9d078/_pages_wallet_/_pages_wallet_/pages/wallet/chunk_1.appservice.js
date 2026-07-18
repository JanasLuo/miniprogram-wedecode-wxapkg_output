$gwx48_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx48_XC_1 || [];
function gz$gwx48_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([[7],[3,'returnLinkUrl']])
Z([[7],[3,'cashLinkUrl']])
Z([[7],[3,'giftcardLinkUrl']])
})(__WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx48_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx48_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx48_XC_1=true;
var x=['./pages/wallet/myWallet/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx48_XC_1_1()
var oD=_n('scroll-view')
_rz(z,oD,'scrollY',0,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,2,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,3,e,s,gg)){hG.wxVkey=1
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
_(r,oD)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx48_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx48_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/wallet/myWallet/index.wxml'] = [$gwx48_XC_1, './pages/wallet/myWallet/index.wxml'];else __wxAppCode__['pages/wallet/myWallet/index.wxml'] = $gwx48_XC_1( './pages/wallet/myWallet/index.wxml' );
	;__wxRoute = "pages/wallet/myWallet/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/wallet/myWallet/index.js";define("pages/wallet/myWallet/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../cwx/cwx.js"),t=require("../common/util.js"),o=require("../common/model.js");(0,n.CPage)({pageId:"10650060696",data:{},onLoad:function(o){var c=this;t.util.showLoading("加载中...");var a=n.cwx.getCurrentPage();this.getUersInfo().then((function(n){wx.j("a45"),(0,t.sendUbt)({code:129944,key:"c_payWallet_pageLoad",type:"info",chainName:"myWallet-onload-data",desc:"我的钱包页onLoad 获取信息成功",isPrdTrace:!0,extend:{desc:JSON.stringify(o)}}),c.setData(e({},n))})).catch((function(e){wx.j("Q0d"),(0,t.sendUbt)({code:129944,key:"c_payWallet_pageLoad",type:"error",level:"p2",chainName:"myWallet-getData-error",desc:"我的钱包页 接口返回失败 Code 不为 0 获取信息错误",isPrdTrace:!0,extend:{desc:JSON.stringify(e)}}),t.util.showToast(e.rmsg,"none",(function(){wx.j("QsU"),a.navigateBack()}))})).finally((function(){wx.j("McS"),t.util.hideLoading()}))},getUersInfo:function(){return wx.j("Jlh"),new Promise((function(e,n){wx.j("grU"),(0,o.WalletFetchUserInfoHomeModel)({requestType:["account"]},{onSuccess:function(t){if(wx.j("KEF"),0===t.rc){var o=t.accountInfo||{};e(o)}else n({rc:t.rc,rmsg:t.rmsg||""})},onError:function(e){wx.j("gGJ"),n({rc:10001,rmsg:"服务异常，请重试！-E08"})}})}))},jumpToH5:function(e){wx.j("0su");var o=e.currentTarget,c=o.dataset.jumpurl||"",a=o.dataset.type||"";(0,t.sendUbt)({code:129944,key:"c_payWallet_pageLoad",type:"click",chainName:"myWallet-jumpToH5",desc:"跳转到H5",isPrdTrace:!0,extend:{desc:JSON.stringify({urlOrin:c,jumpType:a,jumpURL:r})}});var r=c;if("wallet"===a){var i="https://pages.c-ctrip.com/Finance/WechatMiniPages/miniRedirect.html?ver=".concat((new Date).getTime()),s="".concat(r.substr(0,r.indexOf("?")),"?source=13&navBarStyle=white&from=").concat(encodeURIComponent(i),"&ver=").concat((new Date).getTime());r="".concat(i,"&redirectUrl=").concat(encodeURIComponent(s))}if("gift"===a&&(r=r.indexOf("?")>-1?"".concat(r,"&from=").concat(encodeURIComponent("pages/wallet/myWallet/index")):"".concat(r,"?from=").concat(encodeURIComponent("pages/wallet/myWallet/index"))),"paymentSet"===a){var l=wx.getAccountInfoSync(),d=n.__global.env||l.miniProgram.envVersion;r="".concat("develop"===d||"fat"===d?"https://secure.fat18.qa.nt.ctripcorp.com":"https://secure.ctrip.com","/webapp/paywallet/paymentset?from=").concat(encodeURIComponent("pages/wallet/myWallet/index"))}(0,t.sendUbt)({key:"c_payWallet_jumpToH5",desc:"跳转到H5",extend:{desc:JSON.stringify({urlOrin:c,jumpType:a,jumpURL:r})}}),n.cwx.component.cwebview({data:{url:encodeURIComponent(r),needLogin:!0}})},onReady:function(){},onShow:function(){},onHide:function(){},onUnload:function(){},onPullDownRefresh:function(){},onReachBottom:function(){},onShareAppMessage:function(){}});
},{isPage:true,isComponent:true,currentFile:'pages/wallet/myWallet/index.js'});require("pages/wallet/myWallet/index.js");