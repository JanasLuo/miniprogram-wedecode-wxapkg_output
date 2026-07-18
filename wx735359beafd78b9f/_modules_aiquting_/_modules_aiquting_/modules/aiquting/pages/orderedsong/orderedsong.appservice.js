$gwx1_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_33 || [];
function gz$gwx1_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'#000'])
Z([3,''])
Z([[7],[3,'network']])
Z([3,'onReportPageTouch'])
Z([3,'ordered-song'])
Z([[2,'||'],[[2,'!'],[[7],[3,'isEmpty']]],[[7],[3,'isNeedSync']]])
Z([3,'scrollBottom'])
Z([3,'song-list-wrap'])
Z([1,true])
Z([3,'getOrderedSongList'])
Z([1,'song'])
Z([[7],[3,'songList']])
Z([3,'_toHome'])
Z([3,'empty-wrap'])
Z([3,'没有添加已点歌曲'])
Z([1,false])
Z([3,'https://moss.tai.qq.com/src/mycar/aiquting/images/ordersong/close.svg'])
Z([3,'width:24rpx;height:24rpx;'])
Z([[7],[3,'showPopup']])
Z([3,'getOrderedSongListVersion'])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_33=true;
var x=['./modules/aiquting/pages/orderedsong/orderedsong.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_33_1()
var o8F=_mz(z,'tms-navbar',['backgroundColor',0,'frontColor',1,'title',1],[],e,s,gg)
_(r,o8F)
var x7F=_v()
_(r,x7F)
if(_oz(z,3,e,s,gg)){x7F.wxVkey=1
var f9F=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var c0F=_v()
_(f9F,c0F)
if(_oz(z,6,e,s,gg)){c0F.wxVkey=1
var hAG=_mz(z,'scroll-view',['bindscrolltolower',7,'class',1,'scrollY',2],[],e,s,gg)
var oBG=_mz(z,'songlist',['bind:updateOrderedSong',10,'listType',1,'songs',2],[],e,s,gg)
_(hAG,oBG)
_(c0F,hAG)
}
else{c0F.wxVkey=2
var cCG=_mz(z,'view',['bind:tap',13,'class',1],[],e,s,gg)
var oDG=_n('empty')
_rz(z,oDG,'tips',15,e,s,gg)
_(cCG,oDG)
_(c0F,cCG)
}
c0F.wxXCkey=1
c0F.wxXCkey=3
c0F.wxXCkey=3
_(x7F,f9F)
}
else{x7F.wxVkey=2
var lEG=_n('network')
_rz(z,lEG,'showBtn',16,e,s,gg)
_(x7F,lEG)
}
var aFG=_mz(z,'tms-popup',['closeIcon',17,'closeIconStyle',1,'show',2],[],e,s,gg)
_(r,aFG)
var tGG=_n('orderlimitdialog')
_rz(z,tGG,'bind:updateVersion',20,e,s,gg)
_(r,tGG)
x7F.wxXCkey=1
x7F.wxXCkey=3
x7F.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/orderedsong/orderedsong.wxml'] = [$gwx1_XC_33, './modules/aiquting/pages/orderedsong/orderedsong.wxml'];else __wxAppCode__['modules/aiquting/pages/orderedsong/orderedsong.wxml'] = $gwx1_XC_33( './modules/aiquting/pages/orderedsong/orderedsong.wxml' );
	;__wxRoute = "modules/aiquting/pages/orderedsong/orderedsong";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/orderedsong/orderedsong.js";define("modules/aiquting/pages/orderedsong/orderedsong.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator");require("../../../../@babel/runtime/helpers/Arrayincludes");var r=s(require("../../logic/Controller")),o=require("../../utils/util");function s(e){return e&&e.__esModule?e:{default:e}}var i=["none","offline","unknown"];Page({data:{songList:[],showPopup:!1,network:!0,isEmpty:!1,isNeedSync:!1},timer:null,curOrderedSongListVersion:"",onLoad:function(e){var r=this,o=wx.getStorageSync("ordersong.orderedSongs")||[];console.log("songs",o),this.setData({songList:o,isEmpty:!o.length}),this.getOrderedSongList("loading"),wx.onNetworkStatusChange((function(e){var o=e.networkType,s=void 0===o?"":o,a=e.isConnected,d=void 0===a||a,u=!i.includes(s)||d;r.setData({network:u}),u&&n(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.getOrderedSongList("loading");case 2:case"end":return e.stop()}}),e)})))()}))},onReady:function(){},onShow:function(){console.log("ordersong onShow")},onHide:function(){console.log("ordersong onHide",this.timer),clearInterval(this.timer)},onUnload:function(){console.log("ordersong onUnload",this.timer),clearInterval(this.timer)},onShareAppMessage:function(){return{title:""}},getOrderedSongListVersion:function(e){var r=this;return n(t.default.mark((function n(){var o,s,i,a;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o=e.detail,i=(s=o||{}).orderedSongListVersion,a=s.leaseTime,wx.setStorageSync("ordersong.leaseTime",a),r.curOrderedSongListVersion&&r.curOrderedSongListVersion!==i&&r.getOrderedSongList("toast");case 4:case"end":return t.stop()}}),n)})))()},getOrderedSongList:function(e){var o=this;return n(t.default.mark((function n(){var s,i,a,d,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return console.log("getOrderedSongList"),"loading"===e&&wx.showLoading({title:"加载中..."}),"toast"===e&&wx.showToast({icon:"none",title:"已点列表刷新成功",duration:3e3}),t.next=5,r.default.getOrderedSongList();case 5:s=t.sent,i=s.orderedSongListVersion,a=s.carOrderedSongListVersion,d=s.songs,u=void 0===d?[]:d,"loading"===e&&wx.hideLoading(),o.curOrderedSongListVersion=i,o.setData({songList:u,isEmpty:!u.length,isNeedSync:i!==a}),wx.setStorageSync("ordersong.orderedSongs",u);case 14:case"end":return t.stop()}}),n)})))()},_showPopup:function(){this.setData({showPopup:!0})},_sendToCar:(0,o.throttle)(n(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.data.isNeedSync){e.next=2;break}return e.abrupt("return");case 2:return e.prev=2,e.next=5,r.default.syncOrderedSongListToCar();case 5:wx.showToast({icon:"none",title:"同步到车机成功",duration:1500}),this.getOrderedSongList("none"),e.next=12;break;case 9:e.prev=9,e.t0=e.catch(2),wx.showToast({icon:"none",title:"同步失败，请稍后再试",duration:1500});case 12:case"end":return e.stop()}}),e,this,[[2,9]])})))),_toHome:function(){wx.navigateBack()},_formarSongsList:function(t){var n=t.map((function(t){return e({id:t.songId,title:t.songName,name:t.singerName,pic:t.albumPic},t)}));this.setData({songList:n,isEmpty:!n.length})},tmsAutoReport:!0,tmsReportEvents:[{name:"_showPopup",type:"bind:tap"},{name:"getOrderedSongList",type:"bind:updateOrderedSong"},{name:"_toHome",type:"bind:tap"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/orderedsong/orderedsong.js'});require("modules/aiquting/pages/orderedsong/orderedsong.js");