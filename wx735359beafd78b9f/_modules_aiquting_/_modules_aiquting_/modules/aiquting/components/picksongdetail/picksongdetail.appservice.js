$gwx1_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx1_XC_13 || [];
function gz$gwx1_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'network']])
Z([3,'order-song-detail'])
Z([[6],[[7],[3,'detailInfo']],[3,'title']])
Z([3,'onReachBottom'])
Z([3,'search-list'])
Z([1,true])
Z([3,'detailPick'])
Z([1,'Song'])
Z([[7],[3,'songList']])
Z([1,false])
})(__WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx1_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx1_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx1_XC_13=true;
var x=['./modules/aiquting/components/picksongdetail/picksongdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx1_XC_13_1()
var c9C=_v()
_(r,c9C)
if(_oz(z,0,e,s,gg)){c9C.wxVkey=1
var o0C=_n('view')
_rz(z,o0C,'class',1,e,s,gg)
var lAD=_v()
_(o0C,lAD)
if(_oz(z,2,e,s,gg)){lAD.wxVkey=1
}
var aBD=_mz(z,'scroll-view',['bindscrolltolower',3,'class',1,'scrollY',2],[],e,s,gg)
var tCD=_mz(z,'songlist',['bind:listItemClick',6,'listType',1,'songs',2],[],e,s,gg)
_(aBD,tCD)
_(o0C,aBD)
lAD.wxXCkey=1
_(c9C,o0C)
}
else{c9C.wxVkey=2
var eDD=_n('network')
_rz(z,eDD,'showBtn',9,e,s,gg)
_(c9C,eDD)
}
c9C.wxXCkey=1
c9C.wxXCkey=3
c9C.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx1_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx1_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/aiquting/components/picksongdetail/picksongdetail.wxml'] = [$gwx1_XC_13, './modules/aiquting/components/picksongdetail/picksongdetail.wxml'];else __wxAppCode__['modules/aiquting/components/picksongdetail/picksongdetail.wxml'] = $gwx1_XC_13( './modules/aiquting/components/picksongdetail/picksongdetail.wxml' );
	;__wxRoute = "modules/aiquting/components/picksongdetail/picksongdetail";__wxRouteBegin = true;__wxAppCurrentFile__="modules/aiquting/components/picksongdetail/picksongdetail.js";define("modules/aiquting/components/picksongdetail/picksongdetail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/toConsumableArray"),n=o(require("../../../../@babel/runtime/regenerator")),r=require("../../../../@babel/runtime/helpers/asyncToGenerator"),i=o(require("../../logic/Controller"));function o(e){return e&&e.__esModule?e:{default:e}}var a=getApp().tms,s=["none","offline","unknown"];Component({behaviors:[],properties:{detailType:{type:String},detailId:{type:String},pickedSongs:{type:Array,value:[]}},data:{navFixedHeight:a.rpxToPx(176),type:"",id:"",songList:[],network:!0,detailInfo:{},total:0,offset:0},lifetimes:{created:function(){},attached:function(){var e=this;console.log("detail properties",this.properties);var t=this.properties,i=t.detailType,o=t.detailId;o&&(this.setData({type:i,id:o}),this._getDetail(i,o),wx.onNetworkStatusChange((function(t){var i=t.networkType,o=void 0===i?"":i,a=t.isConnected,c=void 0===a||a,u=!s.includes(o)||c;e.setData({network:u}),u&&r(n.default.mark((function t(){return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.refreshData();case 2:case"end":return t.stop()}}),t)})))()})))},moved:function(){},detached:function(){}},observers:{pickedSongs:function(e){console.log("observers pickedSongs",e);var t=this.data.songList,n=e.map((function(e){return e.songId}));t.forEach((function(e){var t=n.includes(e.songId);console.log("observers isPick",t),e.isPick=t})),console.log("observers songList, index",t),this.setData({songList:t})}},methods:{onReachBottom:function(){var e=this;return r(n.default.mark((function t(){var r,i,o,a,s,c;return n.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log("onReachBottom"),r=e.data,i=r.type,o=r.id,a=r.offset,s=r.total,!((c=a+20)>=s)){t.next=6;break}return wx.showToast({icon:"none",title:"已经到底了",duration:1500}),t.abrupt("return");case 6:e.setData({offset:c}),e._getDetail(i,o,c);case 8:case"end":return t.stop()}}),t)})))()},refreshData:function(){var e=this.data,t=e.type,n=e.id;this._getDetail(t,n)},_getDetail:function(e,t){var i=arguments,o=this;return r(n.default.mark((function r(){var a;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:if(a=i.length>2&&void 0!==i[2]?i[2]:0,wx.showLoading({title:"加载中..."}),"Singer"!==e){n.next=7;break}return n.next=5,o._getSingerInfo(t,a);case 5:n.next=10;break;case 7:if("SongList"!==e){n.next=10;break}return n.next=10,o._getSongListDetail(t,a);case 10:console.log("hideLoading"),wx.hideLoading();case 12:case"end":return n.stop()}}),r)})))()},_getSingerInfo:function(e){var o=arguments,a=this;return r(n.default.mark((function r(){var s,c,u,l,d,g,f,p,m,h,v;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s=o.length>1&&void 0!==o[1]?o[1]:0,n.next=3,i.default.getSingerInfo({singerId:e,limit:20,offset:s});case 3:if(c=n.sent,console.log("_getSingerInfo",c),u=c.singerInfo,l=c.songs,d=c.total,a.setData({total:d}),u){n.next=9;break}return n.abrupt("return");case 9:0===s?(g=u.singerPic,f=u.singerName,p=u.songNum,m={pic:g,title:f,num:p},h=a._formarSongList(l),a.setData({detailInfo:m,songList:h})):(v=a._formarSongList(l),a.setData({songList:[].concat(t(a.data.songList),t(v))}));case 10:case"end":return n.stop()}}),r)})))()},_getSongListDetail:function(e){var o=arguments,a=this;return r(n.default.mark((function r(){var s,c,u,l,d,g,f,p,m,h,v;return n.default.wrap((function(n){for(;;)switch(n.prev=n.next){case 0:return s=o.length>1&&void 0!==o[1]?o[1]:0,n.next=3,i.default.getSongListDetail({dissId:e,limit:20,offset:s});case 3:if(c=n.sent,console.log("_getSongListDetail",c),u=c.songListInfo,l=c.songs,d=c.total,a.setData({total:d}),u){n.next=9;break}return n.abrupt("return");case 9:0===s?(g=u.dissCover,f=u.dissTitle,p=u.songNum,m={pic:g,title:f,num:p},h=a._formarSongList(l),a.setData({detailInfo:m,songList:h})):(v=a._formarSongList(l),a.setData({songList:[].concat(t(a.data.songList),t(v))}));case 10:case"end":return n.stop()}}),r)})))()},_formarSongList:function(t){var n=this.properties.pickedSongs.map((function(e){return e.songId}));return t.map((function(t){return e({id:t.songId,title:t.songName,name:t.singerName,pic:t.albumPic,isPick:n.includes(t.songId)},t)}))},detailPick:function(e){console.log("~~~detailPick: e",e);var t=e.detail,n=t.isPick;t.index,this.data.searchList;n||this.triggerEvent("onDetailPick",t)}},tmsAutoReport:!0,tmsReportEvents:[{name:"onReachBottom",type:"bind:scrolltolower"},{name:"detailPick",type:"bind:listItemClick"}],tmsComponentName:"picksongdetail"});
},{isPage:false,isComponent:true,currentFile:'modules/aiquting/components/picksongdetail/picksongdetail.js'});require("modules/aiquting/components/picksongdetail/picksongdetail.js");