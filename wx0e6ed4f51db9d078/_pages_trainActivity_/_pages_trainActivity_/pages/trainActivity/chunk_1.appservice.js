$gwx60_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx60_XC_1 || [];
function gz$gwx60_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[8],'root',[[7],[3,'root']]])
Z([3,'taro_tmpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx60_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx60_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx60_XC_1=true;
var x=['./pages/trainActivity/share/index.wxml','../../../taroBase/base.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx60_XC_1_1()
var oH=e_[x[0]].i
_ai(oH,x[1],e_,x[0],1,1)
var cI=_v()
_(r,cI)
var oJ=_oz(z,1,e,s,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,0,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],2,14)
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx60_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx60_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/trainActivity/share/index.wxml'] = [$gwx60_XC_1, './pages/trainActivity/share/index.wxml'];else __wxAppCode__['pages/trainActivity/share/index.wxml'] = $gwx60_XC_1( './pages/trainActivity/share/index.wxml' );
	;__wxRoute = "pages/trainActivity/share/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/trainActivity/share/index.js";define("pages/trainActivity/share/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../taroCommon"),(wx.tripTaroGlobal57=wx.tripTaroGlobal57||[]).push([[8805],{8014:function(e,t,n){var a=n(32180),o=n(57042),i=n(24460),r=n(20597),c=n(21867),s=n(45023),l=n(90201),h=n(71515),g=n(92954),m=n.n(g),u=n(56884),d=n.n(u),p=n(65542),w=n(13854),x=n(14429),f=function(e){function t(e){var n;return(0,o.Z)(this,t),n=(0,r.Z)(this,t,[e]),(0,s.Z)(n,"calculateHeight",(function(){wx.j("P87"),m().createSelectorQuery().select(".img-box-new").boundingClientRect().exec((function(e){wx.j("0oj");var t=e[0];n.setState({imageBoxHeight:t.height})}))})),(0,s.Z)(n,"saveImageToAlbum",(function(){wx.j("Ode"),w.ZP.showLoading("正在保存图片"),n.state.imageUrl?n.downloadNetFile():n.saveImageBase64()})),wx.j("uvL"),n.checkPerformance=!0,n.state={imageUrl:"",imgBase64:"",shareTitle:"",shareImage:"",sharePath:"",bgColor:"",hideLeftIcon:!1,leftBtnTxt:"分享好友",hideRightBtn:!1,rightBtnTxt:"保存图片",subscribeTmpIds:[],imageBoxHeight:240,showImage:1,backgroundBlurImage:"",navbarMarginTop:0,fullScreen:!1,leftBtnWidth:"",leftBtnHeight:"",rightBtnWidth:"",rightBtnHeight:"",btnBoxBottom:""},n}return(0,c.Z)(t,e),(0,i.Z)(t,[{key:"onLoad",value:function(e){var t=this,n=e.imageUrl,a=e.base64Data,o=e.shareTitle,i=e.shareImage,r=e.shareImg,c=e.sharePath,s=e.subscribeTmpIds,l=void 0===s?[]:s,h=e.leftBtnTxt,g=void 0===h?"分享好友":h,m=e.rightBtnTxt,u=void 0===m?"保存图片":m,d=e.hideRightBtn,p=e.hideLeftIcon,x=e.backgroundBlurImage,f=e.leftButtonImg,b=e.rightButtonImg,B=e.navTitle,v=void 0===B?"携程火车票":B,I=e.fullScreen,T=e.leftBtnWidth,k=e.leftBtnHeight,y=e.rightBtnWidth,C=e.rightBtnHeight,P=e.btnBoxBottom;console.log("options",e),a||n?this.setState({imgBase64:decodeURIComponent(a),imageUrl:decodeURIComponent(n),subscribeTmpIds:decodeURIComponent(l),shareTitle:decodeURIComponent(o),shareImage:decodeURIComponent(r||i),sharePath:decodeURIComponent(c),leftBtnTxt:decodeURIComponent(g),rightBtnTxt:decodeURIComponent(u),hideRightBtn:d,hideLeftIcon:p,backgroundBlurImage:decodeURIComponent(x),leftButtonImg:decodeURIComponent(f),rightButtonImg:decodeURIComponent(b),navTitle:decodeURIComponent(v),fullScreen:I,leftBtnWidth:T,leftBtnHeight:k,rightBtnWidth:y,rightBtnHeight:C,btnBoxBottom:P},(function(){wx.j("WPh"),console.log(111111,t.state)})):w.ZP.showToast({title:"图片异常，请重试",icon:"none"})}},{key:"componentDidMount",value:function(){wx.j("z8S");var e=m().getSystemInfoSync(),t=d().getMenuButtonBoundingClientRect();console.log(e),console.log(t),this.setState({navbarPaddingTop:e.statusBarHeight,navbarHeight:t.height+2*(t.top-e.statusBarHeight)})}},{key:"removeBase64Prefix",value:function(e){if(wx.j("Blb"),!e)return!1;var t="base64,",n=e.indexOf(t);return-1!==n&&e.slice(n+t.length)}},{key:"downloadNetFile",value:function(){wx.j("9BB");var e=this.state.imageUrl;m().downloadFile({url:e,success:function(e){if(wx.j("BI7"),200===e.statusCode){var t=e.tempFilePath;console.log("path",t),m().saveImageToPhotosAlbum({filePath:t,success:function(){wx.j("4hq"),w.ZP.showToast({title:"已保存到相册"})},fail:function(e){wx.j("50f"),console.log("downloadNetFile err:",e),w.ZP.showToast({title:"图片保存失败, 请重试",icon:"none"})}})}}})}},{key:"saveImageBase64",value:function(){wx.j("Leq");var e=this.state.imgBase64,t=this.removeBase64Prefix(e);if(t){var n=d().getFileSystemManager(),a=d().env.USER_DATA_PATH+"/poster.png";n.writeFile({filePath:a,data:t,encoding:"base64",success:function(){wx.j("OoG"),m().saveImageToPhotosAlbum({filePath:a,success:function(){wx.j("ORT"),w.ZP.showToast({title:"已保存到相册"})},fail:function(e){wx.j("1v0"),console.log("saveImageToPhotosAlbum err:",e),w.ZP.showToast({title:"图片保存失败, 请重试",icon:"none"})}})},fail:function(e){wx.j("AtI"),console.log("writeFile err:",e)},complete:function(){wx.j("nLH"),w.ZP.hideLoading()}})}else w.ZP.showToast({title:"图片格式不正确, 请重试",icon:"none"})}},{key:"onShareAppMessage",value:function(){return{path:this.state.sharePath,imageUrl:this.state.shareImage,title:this.state.shareTitle}}},{key:"onSubscribe",value:function(){}},{key:"onClickBack",value:function(){return wx.j("l29"),console.log(111),d().navigateBack()}},{key:"viewReadyHandle",value:function(){}},{key:"render",value:function(){var e=this;wx.j("9SC");var t=this.state,n=t.leftButtonImg,a=t.rightButtonImg,o=t.imageUrl,i=t.imgBase64,r=t.bgColor,c=t.leftBtnTxt,s=t.hideLeftIcon,g=t.hideRightBtn,m=t.rightBtnTxt,u=t.floatTip,d=(t.imageBoxHeight,t.showImage),p=t.backgroundBlurImage,w=t.navbarPaddingTop,f=t.navbarHeight,b=t.navTitle,B=t.fullScreen,v=t.leftBtnWidth,I=t.leftBtnHeight,T=t.rightBtnWidth,k=t.rightBtnHeight,y=t.btnBoxBottom,C={top:"calc(".concat(w,"px)"),height:f+"px",lineHeight:f+"px",textAlign:"center",color:"white",position:"fixed",width:"100%",zIndex:99},P={backgroundColor:"#".concat(r),minHeight:B?"100vh":"calc(100vh - ".concat(f,"px - ").concat(C.top,")"),paddingTop:"calc(".concat(f,"px + ").concat(C.top,")")},N={opacity:d},S={backgroundColor:"#".concat(r)};B&&(N.width="100vw",N.top=0,N.left=0,N.position="absolute",S.position="fixed",S.width="100%",S.boxSizing="border-box",S.padding="0 6.4%",S.left=0,S.bottom=y||"4%");var E={width:v,height:I};n&&(E.background="url(".concat(n,")no-repeat"),E.backgroundSize="contain");var H={width:T,height:k};return a&&(H.background="url(".concat(a,")no-repeat"),H.backgroundSize="contain"),E=JSON.parse(JSON.stringify(E)),H=JSON.parse(JSON.stringify(H)),l.createElement(l.Fragment,null,l.createElement("perinfo-protect-float",null),!(x.Z.isAliApp||x.Z.isBaiduApp)&&l.createElement("authorization-float",{id:"cwxAuthFloat"}),l.createElement(h.View,{className:"share-page-new",style:"background-color: #"+r+"; background: url(".concat(p,"); background-size:cover; ")},l.createElement(h.View,{className:"navbar-wrapper",style:C},l.createElement(h.View,{className:"navbar"},l.createElement(h.View,{className:"action",onClick:this.onClickBack},l.createElement(h.Image,{src:"https://images3.c-ctrip.com/train/hd/20211101-ctrip-new-year-answer/share/icon-return.png",mode:"widthFix",className:"img-back-btn"})),l.createElement(h.Text,{className:"title-text"},b))),l.createElement(h.View,{className:"main-box",style:{}},l.createElement(h.View,{className:"img-box-new",style:P},l.createElement(h.View,{className:"img-mid-new",style:N},l.createElement(h.Image,{src:o||i,className:"img-new",mode:"widthFix",onLoad:this.calculateHeight})),l.createElement(h.View,{className:"btn-box-new",style:S},u&&l.createElement(h.View,{className:"banner"},l.createElement(h.RichText,{nodes:u,className:"banner-txt"})),l.createElement(h.View,{className:"btn-box-content-new"},n?l.createElement(h.Button,{onClick:this.onSubscribe,openType:"share","data-ubt-key":"train_wx_h5share_share",className:"image-btn",style:E}):l.createElement(h.Button,{className:"btn-share-new",onClick:this.onSubscribe,openType:"share","data-ubt-key":"train_wx_h5share_share",style:E},s?null:l.createElement(h.Image,{src:"https://images3.c-ctrip.com/train/hd/20211101-ctrip-new-year-answer/share/icon-share.png",mode:"widthFix"}),c),g?null:a?l.createElement(h.Button,{className:"image-btn",style:H,onClick:this.saveImageToAlbum,"data-ubt-key":"train_wx_h5share_save"}):l.createElement(h.Button,{className:"btn-save-new",onClick:this.saveImageToAlbum,"data-ubt-key":"train_wx_h5share_save",style:H},l.createElement(h.Image,{src:"https://images3.c-ctrip.com/train/hd/20211101-ctrip-new-year-answer/share/icon-save.png",mode:"widthFix"}),m)))))),l.createElement(h.View,{className:"view-check",onAnimationEnd:function(){return e.viewReadyHandle()}}))}}])}(p.Z);f.enableShareAppMessage=!0,Page((0,a.createPageConfig)(f,"pages/trainActivity/share/index",{root:{cn:[]}},{navigationBarTitleText:"分享",navigationStyle:"custom",usingComponents:{"authorization-float":"../../../../@/miniapp/cwx/component/authorizationFloat/index","perinfo-protect-float":"@miniapp/cwx/component/perInfoProtectFloat/index"}}||{}))},79181:function(e){e.exports=require("../../../cwx/cpage/initNavigator")},38641:function(e){e.exports=require("../../../cwx/cpage/ubt.miniapp.js")},56884:function(e){e.exports=require("../../../cwx/cwx")},65238:function(e){e.exports=require("../../../cwx/ext/global")},78297:function(e){e.exports=require("../../../cwx/ext/performance/checkTTI")}},function(e){e.O(0,[6498,2107,1216,8592],(function(){return t=8014,e(e.s=t);var t})),e.O()}]);
},{isPage:true,isComponent:true,currentFile:'pages/trainActivity/share/index.js'});require("pages/trainActivity/share/index.js");