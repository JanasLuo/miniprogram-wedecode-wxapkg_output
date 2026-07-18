$gwx_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_22 || [];
function gz$gwx_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onCreateCanvas'])
Z([3,'onClose'])
Z([[7],[3,'show']])
Z([3,'canvasSuc'])
Z([3,'position: absolute; left: -9999rpx;'])
Z([[7],[3,'template']])
Z([3,'750'])
Z([[7],[3,'showBottom']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_22=true;
var x=['./components/Popup/PosterPopup/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_22_1()
var bQF=_mz(z,'van-overlay',['bind:after-enter',0,'bind:close',1,'show',1],[],e,s,gg)
var xSF=_mz(z,'painter',['bind:imgOK',3,'customStyle',1,'palette',2,'widthPixels',3],[],e,s,gg)
_(bQF,xSF)
var oRF=_v()
_(bQF,oRF)
if(_oz(z,7,e,s,gg)){oRF.wxVkey=1
}
oRF.wxXCkey=1
_(r,bQF)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/Popup/PosterPopup/index.wxml'] = [$gwx_XC_22, './components/Popup/PosterPopup/index.wxml'];else __wxAppCode__['components/Popup/PosterPopup/index.wxml'] = $gwx_XC_22( './components/Popup/PosterPopup/index.wxml' );
	;__wxRoute = "components/Popup/PosterPopup/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/Popup/PosterPopup/index.js";define("components/Popup/PosterPopup/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../utils/qrcode"),e=require("../../../config/env").IMG_URL,o=require("../../../request/invite");Component({properties:{type:{type:String,value:""}},data:{show:!1,qrTxt:"http://www.baidu.com",widget:null,container:null,template:{},image:null,showBottom:!1,inviteCoachCount:null},methods:{getInviteCoachCount:function(){var t=this;o.getUserInviteCoachCount().then((function(e){0===e.code&&t.setData({inviteCoachCount:e.data})}))},getSave:function(){wx.saveImageToPhotosAlbum({filePath:this.data.image,success:function(t){wx.showToast({title:"保存成功"})}}),wx.getSetting({success:function(t){0==t.authSetting["scope.writePhotosAlbum"]&&wx.openSetting()}})},getDraw:function(){var t=this;o.getUserInviteCount().then((function(o){if(0===o.code){t.setData({inviteCoachCount:o.data});var r=wx.getStorageSync("userInfo"),i="https://35-ijiaolian-mp.yzwill.cn/share?id=123&shareId=".concat(r.shareId);console.log(i,"shareUrl1"),t.setData({show:!0}),wx.showLoading({title:"正在努力生成中"}),t.setData({template:{width:"514rpx",height:"856rpx",views:[{type:"image",url:"https://static.ijiaolian.com/applet/share_poster.png",css:{width:"514rpx",height:"856rpx",top:"0rpx",left:"0rpx",rotate:"0",borderColor:"#000000",mode:"scaleToFill"}},{type:"text",text:r.userName,css:{top:"12rpx",left:"85rpx",fontSize:"24rpx",fontWeight:"600",color:"#170606"}},{type:"text",text:"给您分享一个超赞的私教预约平台",css:{top:"44rpx",left:"85rpx",fontSize:"20rpx",color:"#453838"}},{type:"image",url:e+r.headImg,css:{top:"14rpx",left:"14rpx",width:"56rpx",height:"56rpx",borderRadius:"28rpx"}},{type:"text",text:"我已影响了".concat(t.data.inviteCoachCount,"个人爱上运动"),css:{bottom:"140rpx",left:"60rpx",fontSize:"24rpx",color:"#1A1B1D"}},{type:"text",text:"爱教练，帮你找到有爱的教练",css:{bottom:"110rpx",left:"60rpx",fontSize:"24rpx",color:"#1A1B1D"}},{type:"text",text:"长按识别二维码，了解爱教练",css:{bottom:"70rpx",left:"60rpx",fontSize:"20rpx",color:"#B2B1B7"}},{type:"qrcode",content:i,css:{width:"86rpx",height:"85rpx",bottom:"60rpx",right:"50rpx"}}]}})}}))},getDraw2:function(){var t=wx.getStorageSync("userInfo"),o="https://35-ijiaolian-mp.yzwill.cn/test?id=123&shareId=".concat(t.shareId);console.log(o,"shareUrl2"),this.setData({show:!0}),wx.showLoading({title:"正在努力生成中"}),this.setData({template:{width:"514rpx",height:"856rpx",views:[{type:"image",url:"https://static.ijiaolian.com/applet/share_poster2.png",css:{width:"514rpx",height:"856rpx",top:"0rpx",left:"0rpx",rotate:"0",borderColor:"#000000",mode:"scaleToFill"}},{type:"text",text:t.userName,css:{top:"12rpx",left:"85rpx",fontSize:"24rpx",fontWeight:"600",color:"#170606"}},{type:"text",text:t.userName+"邀请您入驻爱教练",css:{top:"44rpx",left:"85rpx",fontSize:"20rpx",color:"#453838"}},{type:"image",url:e+t.headImg,css:{top:"14rpx",left:"14rpx",width:"56rpx",height:"56rpx",borderRadius:"28rpx"}},{type:"text",text:"爱教练",css:{bottom:"140rpx",left:"60rpx",fontSize:"24rpx",color:"#1A1B1D"}},{type:"text",text:"一个超赞的私教预约平台",css:{bottom:"110rpx",left:"60rpx",fontSize:"24rpx",color:"#1A1B1D"}},{type:"text",text:"长按扫码，填写入驻资料",css:{bottom:"70rpx",left:"60rpx",fontSize:"20rpx",color:"#B2B1B7"}},{type:"qrcode",content:o,css:{bottom:"60rpx",right:"50rpx",width:"85rpx",height:"85rpx"}}]}})},shareImage:function(){wx.shareFileMessage({path:this.data.image})},canvasSuc:function(t){console.log(t),this.setData({showBottom:!0}),wx.hideLoading(),this.setData({image:t.detail.path})},initQrcode:function(){new t({usingIn:that,width:60,height:60,canvasId:"qrcode1",text:"http://www.baidu.com"})},previewImg:function(){wx.previewImage({current:this.data.image,urls:[this.data.image]})},showPopup:function(){this.setData({show:!0})},onClose:function(){this.setData({show:!1}),this.setData({showBottom:!1})}}});
},{isPage:false,isComponent:true,currentFile:'components/Popup/PosterPopup/index.js'});require("components/Popup/PosterPopup/index.js");