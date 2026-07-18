$gwx45_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_29 || [];
function gz$gwx45_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'cwxAuthFloat'])
Z([3,'share-page'])
Z([a,[3,'background-color: #'],[[7],[3,'bgColor']],[3,';']])
Z([[2,'!'],[[7],[3,'noQrcodeImg']]])
Z([3,'btn-box'])
Z([[7],[3,'showLeftBtn']])
Z([[7],[3,'showRightBtn']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_29=true;
var x=['./pages/train/share/share.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_29_1()
var oLG=_n('perinfo-protect-float')
_rz(z,oLG,'forceExitMiniapp',0,e,s,gg)
_(r,oLG)
var fMG=_n('authorizationFloat')
_rz(z,fMG,'id',1,e,s,gg)
_(r,fMG)
var cNG=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var hOG=_v()
_(cNG,hOG)
if(_oz(z,4,e,s,gg)){hOG.wxVkey=1
var oPG=_n('view')
_rz(z,oPG,'class',5,e,s,gg)
var cQG=_v()
_(oPG,cQG)
if(_oz(z,6,e,s,gg)){cQG.wxVkey=1
}
var oRG=_v()
_(oPG,oRG)
if(_oz(z,7,e,s,gg)){oRG.wxVkey=1
}
cQG.wxXCkey=1
oRG.wxXCkey=1
_(hOG,oPG)
}
else{hOG.wxVkey=2
}
hOG.wxXCkey=1
_(r,cNG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/share/share.wxml'] = [$gwx45_XC_29, './pages/train/share/share.wxml'];else __wxAppCode__['pages/train/share/share.wxml'] = $gwx45_XC_29( './pages/train/share/share.wxml' );
	;__wxRoute = "pages/train/share/share";__wxRouteBegin = true;__wxAppCurrentFile__="pages/train/share/share.js";define("pages/train/share/share.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o=require("../../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../../cwx/cwx"),e=o(require("../common/TPage")),i=o(require("../common/util")),n=require("../common/trainConfig");(0,e.default)({checkPerformance:!0,pageId:n.shared.pageIds.share.pageId,data:{img:"",shareImg:"",bgColor:"",leftBtnTxt:"分享好友",rightBtnTxt:"保存图片",showRightBtn:!0,showLeftBtn:!0,hasRejectAlbum:!1,noQrcodeImg:"",btnImg:""},onLoad:function(o){console.log(o);var e=o.img,i=void 0===e?"":e,n=o.shareImg,a=void 0===n?"":n,s=o.navTitle,r=void 0===s?"":s,l=o.navBgColor,c=void 0===l?"":l,d=o.bgColor,h=void 0===d?"":d,g=o.btnImg,f=void 0===g?"":g,u=o.leftBtnTxt,m=void 0===u?"分享好友":u,v=o.leftBtnColor,w=void 0===v?"fff":v,x=o.leftBtnBgColor,B=void 0===x?"cd3c44":x,p=o.rightBtnTxt,C=void 0===p?"保存图片":p,I=o.rightBtnColor,b=void 0===I?"1d2a43":I,j=o.rightBtnBgColor,R=void 0===j?"f5c750":j,P=o.showRightBtn,T=void 0===P||P,U=o.showLeftBtn,A=void 0===U||U,S=o.sharePath,F=void 0===S?"":S,L=o.shareTitle,q=void 0===L?"":L,y=o.noQrcodeImg,D=void 0===y?"":y,k=o.ubtKey,K=void 0===k?"":k;r=decodeURIComponent(r),m=decodeURIComponent(m),C=decodeURIComponent(C),i=decodeURIComponent(i),f=decodeURIComponent(f),D=decodeURIComponent(D),a=decodeURIComponent(a),F=decodeURIComponent(F),q=decodeURIComponent(q),T="false"!==T&&0!==T&&T,A="false"!==A&&0!==A&&A,this.setData({img:i,btnImg:f||"https://images3.c-ctrip.com/train/hd/20191108share/btn.png",bgColor:h,leftBtnTxt:m,leftBtnColor:w,leftBtnBgColor:B,rightBtnTxt:C,rightBtnColor:b,rightBtnBgColor:R,showRightBtn:T,showLeftBtn:A,noQrcodeImg:D,ubtKey:K||""}),r&&t.cwx.setNavigationBarTitle({title:r}),c&&t.cwx.setNavigationBarColor({frontColor:"#ffffff",backgroundColor:"#".concat(c)}),Object.assign(this,{sharePath:F,shareImg:a,shareTitle:q})},noop:function(){},reAuthorize:function(o){wx.j("R3S"),o.detail.authSetting["scope.writePhotosAlbum"]&&this.setData({hasRejectAlbum:!1})},onShareAppMessage:function(){return{bu:"train",path:this.sharePath,imageUrl:this.shareImg,title:this.shareTitle}},saveFail:function(){wx.j("F31"),i.default.showModal({m:"图片保存失败"})},saveImageToAlbumHandle:function(){wx.j("HYS");var o=this;wx.getSetting({success:function(t){wx.j("ycS"),t.authSetting["scope.writePhotosAlbum"]?o.save():wx.authorize({scope:"scope.writePhotosAlbum",success:function(){wx.j("rcn"),o.save()},fail:function(){wx.j("OIk"),i.default.showModal({m:"请先授权小程序访问您的相册"}),o.setData({hasRejectAlbum:!0}),console.log("reject")}})},fail:function(){wx.j("EfX"),o.saveFail()}})},save:function(){var o=this;wx.j("2Uk");var e=this.data.img;i.default.showLoading("正在保存图片"),t.cwx.downloadFile({url:e,success:function(t){wx.j("5LK"),i.default.hideLoading(),o.downloadFilePath=t.tempFilePath,o.saveSharePic()},fail:function(){wx.j("tXD"),i.default.hideLoading(),o.saveFail()}})},saveSharePic:function(){var o=this;wx.j("yQs"),t.cwx.saveImageToPhotosAlbum({filePath:this.downloadFilePath,success:function(){wx.j("VyS"),i.default.showModal({m:"已保存到相册系统"})},fail:function(t){wx.j("KXX"),console.log("*********** 保存海报图片 - 失败 ************"),console.log(t),o.saveFail()}})}});
},{isPage:true,isComponent:true,currentFile:'pages/train/share/share.js'});require("pages/train/share/share.js");