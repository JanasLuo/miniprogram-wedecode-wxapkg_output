$gwx16_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_1 || [];
function gz$gwx16_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[7],[3,'loading']]])
Z([[2,'!'],[[7],[3,'showMiniBar']]])
Z([[7],[3,'showNote']])
Z([[7],[3,'showAwardList']])
Z([1,false])
Z([3,'drawer-container'])
Z([[7],[3,'network']])
Z([3,'drawer-songs'])
Z([[2,'==='],[[6],[[7],[3,'nowSong']],[3,'singingStatus']],[1,1]])
Z([[2,'!'],[[7],[3,'showNoSong']]])
Z([[7],[3,'songs']])
Z([3,'index'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'singingStatus']],[1,1]])
Z([3,'item-title'])
Z([[6],[[7],[3,'item']],[3,'hasMV']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'iIsHaveMidi']],[1,1]])
Z([[2,'||'],[[2,'!'],[[6],[[7],[3,'songs']],[3,'length']]],[[7],[3,'showNoSong']]])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_1=true;
var x=['./modules/songrequest/components/note/note.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_1_1()
var oD=_v()
_(r,oD)
if(_oz(z,0,e,s,gg)){oD.wxVkey=1
var fE=_v()
_(oD,fE)
if(_oz(z,1,e,s,gg)){fE.wxVkey=1
}
else{fE.wxVkey=2
var cF=_v()
_(fE,cF)
if(_oz(z,2,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
}
fE.wxXCkey=1
}
var hG=_mz(z,'tms-popup',['show',3,'showCloseIcon',1],[],e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',5,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,6,e,s,gg)){cI.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',7,e,s,gg)
var lK=_v()
_(oJ,lK)
if(_oz(z,8,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(oJ,aL)
if(_oz(z,9,e,s,gg)){aL.wxVkey=1
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_v()
_(oR,cT)
if(_oz(z,12,xQ,oP,gg)){cT.wxVkey=1
var hU=_n('view')
_rz(z,hU,'class',13,xQ,oP,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,14,xQ,oP,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,15,xQ,oP,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(cT,hU)
}
cT.wxXCkey=1
return oR
}
eN.wxXCkey=2
_2z(z,10,bO,e,s,gg,eN,'item','index','index')
}
var tM=_v()
_(oJ,tM)
if(_oz(z,16,e,s,gg)){tM.wxVkey=1
}
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
_(cI,oJ)
}
else{cI.wxVkey=2
var oX=_n('network')
_(cI,oX)
}
cI.wxXCkey=1
cI.wxXCkey=3
_(hG,oH)
_(r,hG)
oD.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/components/note/note.wxml'] = [$gwx16_XC_1, './modules/songrequest/components/note/note.wxml'];else __wxAppCode__['modules/songrequest/components/note/note.wxml'] = $gwx16_XC_1( './modules/songrequest/components/note/note.wxml' );
	;__wxRoute = "modules/songrequest/components/note/note";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/components/note/note.js";define("modules/songrequest/components/note/note.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../../@babel/runtime/helpers/slicedToArray"),t=s(require("../../../../@babel/runtime/regenerator")),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../../dry/navigator/index"),a=s(require("../../logic/Controller"));function s(e){return e&&e.__esModule?e:{default:e}}var o=["none","offline"],i=null,u=null,c=0;Component({data:{height:"",with:"",songs:[],version:"",online:!0,showSlide:"",loading:!0,nowSong:{},showNoSong:!1,network:!0,playStatus:1,showMiniBar:!1,showAwardList:!1},properties:{showNote:{type:Boolean,value:!0}},onLoad:function(){this.setData({height:wx.getSystemInfoSync().windowHeight,width:wx.getSystemInfoSync().windowWidth})},ready:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return wx.onNetworkStatusChange((function(t){var n=t.networkType,r=void 0===n?"":n,a=!o.includes(r);e.setData({network:a}),a&&e.getOrderedList()})),t.next=3,e.getOrderedList();case 3:return t.next=5,e.getTimeInterVersion();case 5:return t.next=7,e.getMiniBarConfig();case 7:e.setData({loading:!1});case 8:case"end":return t.stop()}}),n)})))()},detached:function(){clearInterval(i)},pageLifetimes:{hide:function(){clearInterval(i)},show:function(){var e=this;return n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getOrderedList();case 2:return t.next=4,e.getTimeInterVersion();case 4:case"end":return t.stop()}}),n)})))()}},methods:{routerToAlready:function(){this.setData({showAwardList:!0})},getOrderedList:function(){var r=arguments,s=this;return n(t.default.mark((function n(){var o,i,u,c,d,l,g,f,h,p;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return o=r.length>0&&void 0!==r[0]&&r[0],i={},t.next=4,a.default.getorderedlist(i);case 4:u=t.sent,c=u.songs,d=u.version,l=!0,g=!1,f=[],c.length>=1&&(h=e(c,1),f=h[0],l=!1,g=1!==c.length,1===f.singingStatus&&c.length<3&&(g=!1,c.length<2&&(l=!0))),p=c.length?s.data.playStatus:1,s.setData({songs:c,version:d,nowSong:f,showNoSong:l,showAlready:g,playStatus:p}),s.triggerEvent("syncSongList",{songs:c}),o&&wx.showToast({icon:"none",title:"已同步车机端操作"});case 15:case"end":return t.stop()}}),n)})))()},deleteSongOforderedList:function(e){var r=this;return n(t.default.mark((function n(){var s,o,i,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.currentTarget.dataset,o=s.songid,i=s.subid,u={songId:o,songSubId:i},t.prev=3,t.next=6,a.default.deletesongoforderedlist(u);case 6:return t.next=8,r.getOrderedList();case 8:wx.showToast({icon:"none",title:"删除成功"}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(3),wx.showToast({icon:"none",title:"操作失败"});case 14:case"end":return t.stop()}}),n,null,[[3,11]])})))()},shuffList:function(){var e=this;return n(t.default.mark((function n(){var r,s;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(r=e.data.showAlready,void 0!==r&&r){t.next=3;break}return t.abrupt("return");case 3:return s={},t.prev=4,t.next=7,a.default.shufflesongoforderedlist(s);case 7:return t.next=9,e.getOrderedList();case 9:wx.showToast({icon:"none",title:"打乱顺序成功"}),t.next=15;break;case 12:t.prev=12,t.t0=t.catch(4),wx.showToast({icon:"none",title:"操作失败"});case 15:case"end":return t.stop()}}),n,null,[[4,12]])})))()},toTop:function(e){var r=this;return n(t.default.mark((function n(){var s,o,i,u;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return s=e.currentTarget.dataset,o=s.songid,i=s.subid,u={songId:o,songSubId:i},t.prev=3,t.next=6,a.default.topthesongoforderedlist(u);case 6:return t.next=8,r.getOrderedList();case 8:wx.showToast({icon:"none",title:"置顶成功"}),t.next=14;break;case 11:t.prev=11,t.t0=t.catch(3),wx.showToast({icon:"none",title:"操作失败"});case 14:case"end":return t.stop()}}),n,null,[[3,11]])})))()},getVersion:function(){var e=this;return n(t.default.mark((function n(){var r,s,o;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return r=e.data.version||"",t.next=3,a.default.getVersion({});case 3:if(s=t.sent,o=s.version,r===(void 0===o?"":o)){t.next=9;break}return t.next=9,e.getOrderedList(!0);case 9:case"end":return t.stop()}}),n)})))()},getTimeInterVersion:function(){var e=this;i&&clearInterval(i);var r=getCurrentPages();i=setInterval((function(){n(t.default.mark((function n(){return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,e.getVersion();case 2:if("modules/songrequest/pages/musicdesk/musicdesk"!==r[r.length-1].route){t.next=4;break}return t.abrupt("return");case 4:return t.next=6,e.getKgStatusMessage();case 6:case"end":return t.stop()}}),n)})))()}),5e3)},backSongIndex:function(){this.setData({showAwardList:!1}),getCurrentPages().length<2||(0,r.navigateBack)({},["modules/songrequest/pages/already/already","modules/songrequest/pages/morecity/morecity","modules/songrequest/pages/search/search","modules/songrequest/pages/singerdetail/singerdetail","modules/songrequest/pages/musicdesk/musicdesk"])},closeAlready:function(){this.setData({showAwardList:!1})},openControl:function(){var e=this.data.songs;(void 0===e?[]:e).length?wx.navigateTo({url:"/modules/songrequest/pages/musicdesk/musicdesk"}):wx.showToast({icon:"none",title:"先点首歌吧"})},getKgStatusMessage:function(){var e=this;return n(t.default.mark((function n(){var r,s,o,i;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getKgStatusMessage();case 2:r=t.sent,s=r.kgStatusMessage,o=(void 0===s?{}:s).playStatus,i=void 0===o?1:o,e.setData({playStatus:i});case 7:case"end":return t.stop()}}),n)})))()},handlePlayTap:function(){var e=this.data,r=e.playStatus,s=void 0===r?1:r,o=e.songs;if((void 0===o?[]:o).length){var i=(new Date).getTime(),d=s>1?1:2,l={cmd:"PLAY_CONTROL",kgStatusMessage:{playStatus:d},kgStatusKey:"playStatus",kgStatusVal:d};this.setData({playStatus:d}),0!==c&&i-c<1e3&&(clearTimeout(u),u=null),c=i,u=setTimeout((function(){n(t.default.mark((function e(){return t.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,a.default.setKgStatusMessage(l);case 2:case"end":return e.stop()}}),e)})))()}),500)}else wx.showToast({icon:"none",title:"先点首歌吧"})},getMiniBarConfig:function(){var e=this;return n(t.default.mark((function n(){var r,s,o,i,u,c;return t.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,a.default.getBasicInfo();case 2:return r=t.sent,s=r.channel,o=void 0===s?"":s,t.next=7,a.default.getMiniBarConfig();case 7:i=t.sent,u=i.channels,c=!!(void 0===u?[]:u).includes(o),e.setData({showMiniBar:c});case 12:case"end":return t.stop()}}),n)})))()}},tmsAutoReport:!0,tmsReportEvents:[{name:"routerToAlready",type:"catch:tap"},{name:"openControl",type:"catch:tap"},{name:"handlePlayTap",type:"catch:tap"},{name:"shuffList",type:"catch:tap"},{name:"toTop",type:"catch:tap"},{name:"deleteSongOforderedList",type:"catch:tap"},{name:"backSongIndex",type:"catch:tap"},{name:"closeAlready",type:"catch:tap"}],tmsComponentName:"note"});
},{isPage:false,isComponent:true,currentFile:'modules/songrequest/components/note/note.js'});require("modules/songrequest/components/note/note.js");