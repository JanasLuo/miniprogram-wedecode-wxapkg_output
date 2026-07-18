$gwx1_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_34 || [];
function gz$gwx1_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([3,'#000'])
Z([3,'热门歌手'])
Z([3,'onReportPageTouch'])
Z([3,'home-content'])
Z([[2,'!'],[[7],[3,'loading']]])
Z([1,false])
Z([3,'true'])
Z([[7],[3,'overlayIsShow']])
Z([[7],[3,'orderedCount']])
Z([3,'getOrderedSongListVersion'])
Z(z[10])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_34=true;
var x=['./modules/aiquting/pages/ordersinger/ordersinger.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_34_1()
var bIG=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'frontColor',1,'title',2],[],e,s,gg)
_(r,bIG)
var oJG=_mz(z,'view',['bind:touchstart',4,'class',1],[],e,s,gg)
var xKG=_v()
_(oJG,xKG)
if(_oz(z,6,e,s,gg)){xKG.wxVkey=1
}
var oLG=_mz(z,'tms-overlay',['hideOnTap',7,'lockScroll',1,'show',2],[],e,s,gg)
var fMG=_n('orderedbtn-tip')
_rz(z,fMG,'orderedCount',10,e,s,gg)
_(oLG,fMG)
_(oJG,oLG)
xKG.wxXCkey=1
_(r,oJG)
var cNG=_n('orderlimitdialog')
_rz(z,cNG,'bind:updateVersion',11,e,s,gg)
_(r,cNG)
var hOG=_n('orderedbtn')
_rz(z,hOG,'orderedCount',12,e,s,gg)
_(r,hOG)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/pages/ordersinger/ordersinger.wxml'] = [$gwx1_XC_34, './modules/aiquting/pages/ordersinger/ordersinger.wxml'];else __wxAppCode__['modules/aiquting/pages/ordersinger/ordersinger.wxml'] = $gwx1_XC_34( './modules/aiquting/pages/ordersinger/ordersinger.wxml' );
	;__wxRoute = "modules/aiquting/pages/ordersinger/ordersinger";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/pages/ordersinger/ordersinger.js";define("modules/aiquting/pages/ordersinger/ordersinger.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=a(require("../../../../@babel/runtime/regenerator")),t=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=a(require("../../logic/Controller")),n=a(require("../../utils/eventBus"));function a(e){return e&&e.__esModule?e:{default:e}}Page({data:{areaList:[],typeList:[],activeAreaId:"-100",activeTypeId:"-100",singers:[],singerListScrollTop:0,loading:!1,overlayIsShow:!1,orderedCount:0},curOrderedSongListVersion:"",onLoad:function(e){var t=this;n.default.subscribeOverlayStatus("singer",(function(e){t.setData({overlayIsShow:e})})),n.default.orderedCountSubscribe("singer",(function(e){t.setData({orderedCount:e})}));var r=this.options.orderedCount,a=this.data,i=a.activeAreaId,o=a.activeTypeId;this.getSingerType(),this.getSingerList({areaId:i,typeId:o}),this.setData({orderedCount:r})},onReady:function(){},onShow:function(){this.getOrderedSongList()},onHide:function(){},onUnload:function(){n.default.unsubscribeOverlayStatus("singer"),n.default.unsubscribeOrderedCount("singer")},onShareAppMessage:function(){return{title:""}},goToSingerDetail:function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,n=void 0===r?"":r;wx.navigateTo({url:"/modules/aiquting/pages/ordersongdetail/ordersongdetail?listType=Singer&id=".concat(n,"&orderedCount=").concat(this.data.orderedCount)})},getSingerType:function(){var n=this;return t(e.default.mark((function t(){var a,i,o;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,r.default.getSingerType();case 2:a=e.sent,i=a.areaList,o=a.typeList,console.log({areaList:i,typeList:o}),n.setData({areaList:i||[],typeList:o||[]});case 7:case"end":return e.stop()}}),t)})))()},getSingerList:function(n){var a=this;return t(e.default.mark((function t(){var i,o,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=n.areaId,o=n.typeId,wx.showLoading({title:"加载中"}),e.next=4,r.default.getSingerList({area:i,type:o});case 4:s=e.sent,a.setData({singers:s.singers||[],loading:!1}),wx.hideLoading();case 7:case"end":return e.stop()}}),t)})))()},changeArea:function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,n=void 0===r?"":r;n!==this.data.activeAreaId&&(this.setData({activeAreaId:n,singerListScrollTop:0,loading:!0}),this.getSingerList({areaId:n,typeId:this.data.activeTypeId}))},changeType:function(e){var t=(e.currentTarget||{}).dataset,r=(void 0===t?{}:t).id,n=void 0===r?"":r;n!==this.data.activeTypeId&&(this.setData({activeTypeId:n,singerListScrollTop:0,loading:!0}),this.getSingerList({areaId:this.data.activeAreaId,typeId:n}))},onSingerListScroll:function(e){var t=e.detail.scrollTop;console.log("onSingerListScroll scroll",e.detail),this.scrollTop=t},getOrderedSongListVersion:function(e){var t=e.detail;console.log("singer getOrderedSongListVersion",t,"currentVersion = ",this.curOrderedSongListVersion);var r=t||{},n=r.orderedSongListVersion,a=r.leaseTime;wx.setStorageSync("ordersong.leaseTime",a),this.curOrderedSongListVersion&&this.curOrderedSongListVersion!==n&&this.getOrderedSongList()},getOrderedSongList:function(){var n=this;return t(e.default.mark((function t(){var a,i,o,s,d;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return console.log("singer getOrderedSongList"),e.next=3,r.default.getOrderedSongList();case 3:a=e.sent,i=a.orderedSongListVersion,a.carOrderedSongListVersion,o=a.songs,d=[],(s=void 0===o?[]:o).forEach((function(e){d.push(e.songId)})),n.setData({orderedCount:d.length}),n.curOrderedSongListVersion=i,wx.setStorageSync("ordersong.orderedSongs",s),console.log("LGB","current order version = "+n.curOrderedSongListVersion);case 14:case"end":return e.stop()}}),t)})))()},navBarAttached:function(){},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"changeArea",type:"catch:tap"},{name:"changeType",type:"catch:tap"},{name:"goToSingerDetail",type:"catch:tap"},{name:"getOrderedSongListVersion",type:"bind:updateVersion"}]});
},{isPage:true,isComponent:true,currentFile:'modules/aiquting/pages/ordersinger/ordersinger.js'});require("modules/aiquting/pages/ordersinger/ordersinger.js");