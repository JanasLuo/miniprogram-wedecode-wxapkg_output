$gwx16_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx16_XC_11 || [];
function gz$gwx16_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rgba(0,0,0,0)'])
Z([3,'navBarAttached'])
Z([1,false])
Z([3,'#000'])
Z([3,''])
Z([3,'onReportPageTouch'])
Z([3,'handleWrapTap'])
Z([3,'wrap'])
Z([a,[3,'padding-top:'],[[7],[3,'navFixedHeight']],[3,'px']])
Z([[7],[3,'network']])
Z([3,'wrap-content'])
Z([a,[3,'height: calc(100vh - '],z[8][2],[3,'px)']])
Z([[2,'>='],[[6],[[7],[3,'songs']],[3,'length']],[1,2]])
Z([3,'song-center'])
Z([[2,'!'],[[7],[3,'lyricsStatus']]])
Z([[6],[[7],[3,'kgLyricList']],[3,'length']])
Z([[7],[3,'kgLyricList']])
Z([3,'index'])
Z([[7],[3,'item']])
Z([3,'syncSongList'])
Z([3,'note-comp'])
Z(z[2])
Z([[7],[3,'showNotSong']])
})(__WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx16_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx16_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx16_XC_11=true;
var x=['./modules/songrequest/pages/musicdesk/musicdesk.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx16_XC_11_1()
var o8C=_mz(z,'tms-navbar',['backgroundColor',0,'bind:navBarAttached',1,'enableHomeNav',1,'frontColor',2,'title',3],[],e,s,gg)
_(r,o8C)
var c9C=_mz(z,'view',['bind:touchstart',5,'catchtap',1,'class',2,'style',3],[],e,s,gg)
var o0C=_v()
_(c9C,o0C)
if(_oz(z,9,e,s,gg)){o0C.wxVkey=1
var lAD=_mz(z,'view',['class',10,'style',1],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,12,e,s,gg)){aBD.wxVkey=1
}
var tCD=_n('view')
_rz(z,tCD,'class',13,e,s,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,14,e,s,gg)){eDD.wxVkey=1
}
else{eDD.wxVkey=2
var bED=_v()
_(eDD,bED)
if(_oz(z,15,e,s,gg)){bED.wxVkey=1
var oFD=_v()
_(bED,oFD)
var xGD=function(fID,oHD,cJD,gg){
var oLD=_v()
_(cJD,oLD)
if(_oz(z,18,fID,oHD,gg)){oLD.wxVkey=1
}
oLD.wxXCkey=1
return cJD
}
oFD.wxXCkey=2
_2z(z,16,xGD,e,s,gg,oFD,'item','index','index')
}
bED.wxXCkey=1
}
eDD.wxXCkey=1
_(lAD,tCD)
aBD.wxXCkey=1
_(o0C,lAD)
}
else{o0C.wxVkey=2
var cMD=_n('network')
_(o0C,cMD)
}
o0C.wxXCkey=1
o0C.wxXCkey=3
_(r,c9C)
var oND=_mz(z,'note',['bindsyncSongList',19,'id',1,'showNote',2],[],e,s,gg)
_(r,oND)
var h7C=_v()
_(r,h7C)
if(_oz(z,22,e,s,gg)){h7C.wxVkey=1
}
h7C.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx16_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx16_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.wxml'] = [$gwx16_XC_11, './modules/songrequest/pages/musicdesk/musicdesk.wxml'];else __wxAppCode__['modules/songrequest/pages/musicdesk/musicdesk.wxml'] = $gwx16_XC_11( './modules/songrequest/pages/musicdesk/musicdesk.wxml' );
	;__wxRoute = "modules/songrequest/pages/musicdesk/musicdesk";__wxRouteBegin = true;__wxAppCurrentFile__="modules/songrequest/pages/musicdesk/musicdesk.js";define("modules/songrequest/pages/musicdesk/musicdesk.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../../@babel/runtime/helpers/slicedToArray"),e=r(require("../../../../@babel/runtime/regenerator")),a=require("../../../../@babel/runtime/helpers/asyncToGenerator"),n=r(require("../../logic/Controller"));function r(t){return t&&t.__esModule?t:{default:t}}var s,i=["none","offline"],c=[{key:"accompanimentVoice",cmd:"CHANGE_VOICE_ACCOMPANIMENT",timer:null,getDate:0},{key:"microphoneVoice",cmd:"CHANGE_VOICE_MIRCOPHONE",timer:null,getDate:0},{key:"transitionVoice",cmd:"CHANGE_VOICE_TRANSITION",timer:null,getDate:0},{key:"playStatus",cmd:"PLAY_CONTROL",timer:null,getDate:0},{key:"accompanimentStatus",cmd:"ACCOMPANIMENT_SWITCH",timer:null,getDate:0},{key:"again",cmd:"SING_ONCE_MORE",timer:null,getDate:0},{key:"next",cmd:"NEXT_SONG",timer:null,getDate:0}];Page({data:{navFixedHeight:0,lyricsStatus:!1,kgStatus:{accompanimentVoice:7,microphoneVoice:10,transitionVoice:5,playStatus:1,accompanimentStatus:2},accompanyLeft:0,microphoneLeft:0,showCadence:!1,songs:[],showNotSong:!1,network:!0,scrollText:!1,scrollTop:0},rate:0,maxStatusLeft:0,lastkgLyricId:"",onShow:function(){var t=this;return a(e.default.mark((function a(){var n,r,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return wx.onNetworkStatusChange((function(e){var a=e.networkType,n=void 0===a?"":a,r=!i.includes(n);t.setData({network:r})})),e.next=3,new Promise((function(t){return wx.getNetworkType({complete:function(e){return t(e)}})}));case 3:return n=e.sent,r=n.networkType,s=void 0===r?"":r,t.setData({network:"none"!==s}),e.next=9,t.getWrapInfo();case 9:t.getKgStatus();case 10:case"end":return e.stop()}}),a)})))()},onUnload:function(){clearInterval(s)},navBarAttached:function(t){var e=t.detail,a=e.statusBarHeight,n=void 0===a?0:a,r=e.navBarHeight,s=n+(void 0===r?0:r);this.setData({navFixedHeight:s})},showLyrics:function(){this.setData({lyricsStatus:!this.data.lyricsStatus})},getKgStatus:function(){var t=this;s=setInterval((function(){a(e.default.mark((function a(){return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:t.getKgStatusMessage();case 1:case"end":return e.stop()}}),a)})))()}),5e3)},getKgStatusMessage:function(){var t=this;return a(e.default.mark((function a(){var r,s,i;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,n.default.getKgStatusMessage();case 2:r=e.sent,s=r.kgStatusMessage,i=void 0===s?{}:s,t.setData({kgStatus:i}),t.getStatusWidth();case 7:case"end":return e.stop()}}),a)})))()},openWalkers:function(){var t=this.data.kgStatus.accompanimentStatus,e=1,a="原唱开";1===(void 0===t?1:t)?(e=2,a="原唱关"):(e=1,a="原唱开"),this.setData({"kgStatus.accompanimentStatus":e}),this.setKgStatus("accompanimentStatus",e),wx.showToast({icon:"none",title:a})},openCadence:function(){var t=this.data.showCadence,e=void 0!==t&&t;this.setData({showCadence:!e})},openSongList:function(){return a(e.default.mark((function t(){var a,n,r;return e.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(0!==(a=getCurrentPages()).length){t.next=3;break}return t.abrupt("return",null);case 3:if(n=a[a.length-1],r=n.selectComponent("#note-comp")){t.next=7;break}return t.abrupt("return",null);case 7:if(t.t0=r,!t.t0){t.next=11;break}return t.next=11,r.routerToAlready();case 11:case"end":return t.stop()}}),t)})))()},syncSongList:function(t){var n=this;return a(e.default.mark((function a(){var r,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return r=t.detail,s=(void 0===r?{}:r).songs,c=!(i=void 0===s?[]:s).length,n.setData({songs:i,showNotSong:c}),e.next=6,n.getKgLyric();case 6:return e.next=8,n.getWidth();case 8:if(!c){e.next=12;break}return e.next=11,new Promise((function(t){return setTimeout(t,5e3)}));case 11:n.reLaunchIndex();case 12:case"end":return e.stop()}}),a)})))()},getKgLyric:function(){var r=this;return a(e.default.mark((function a(){var s,i,c,o,u,d,l;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(s=t(r.data.songs,1),i=s[0],c=(void 0===i?{}:i).id,o=void 0===c?"":c,r.lastkgLyricId!==o){e.next=4;break}return e.abrupt("return");case 4:return r.lastkgLyricId=o,r.setData({kgLyricList:[]}),e.next=8,n.default.getKgLyric({songId:o});case 8:u=e.sent,d=u.content,l=(l=(void 0===d?"":d).replace(/\[[0-9]{2}:[0-9]{2}\.[0-9]{2}\]/g,"").split("]"))[l.length-1].split("\n"),r.setData({kgLyricList:l});case 14:case"end":return e.stop()}}),a)})))()},handleCadence:function(t){var e=t.detail.x,a=void 0===e?0:e,n=t.currentTarget.dataset.type,r=void 0===n?"":n;this.formatLeft(a,r)},onAccompanyTouchMove:function(e){var a=t(e.touches,1)[0].clientX,n=void 0===a?0:a,r=e.currentTarget.dataset.type,s=void 0===r?"":r;this.formatLeft(n,s)},getWidth:function(){var n=this;return a(e.default.mark((function a(){var r,s,i,c;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,Promise.all([new Promise((function(t){return wx.createSelectorQuery().select(".max-song-name").boundingClientRect().exec((function(e){return t(e[0])}))}))||{},new Promise((function(t){return wx.createSelectorQuery().select(".current-song-name").boundingClientRect().exec((function(e){return t(e[0])}))}))||{}]);case 2:r=e.sent,s=t(r,2),i=s[0],c=s[1],n.setData({scrollText:i.width<c.width});case 7:case"end":return e.stop()}}),a)})))()},formatLeft:function(t,e){var a=28.2*this.rate,n=73*this.rate,r=Math.round((t-n)/a),s=a*r-7.5,i=10*a-15,c=0,o=0;s>0&&(c=s,o=r),c>i&&(c=i,o=10);var u="";"accompany"===e?(u="accompanimentVoice",this.setData({accompanyLeft:c,"kgStatus.accompanimentVoice":o})):(u="microphoneVoice",this.setData({microphoneLeft:c,"kgStatus.microphoneVoice":o})),this.setKgStatus(u,o)},getWrapInfo:function(){var t=this;return a(e.default.mark((function a(){var n,r,s;return e.default.wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,new Promise((function(t){return setTimeout(t,200)}));case 2:return e.next=4,new Promise((function(t){return wx.createSelectorQuery().select(".wrap").boundingClientRect().exec((function(e){return t(e[0])}))}));case 4:if(e.t0=e.sent,e.t0){e.next=7;break}e.t0={};case 7:n=e.t0,r=n.width,s=void 0===r?375:r,t.rate=s/375,t.maxStatusLeft=282*t.rate-15,t.getStatusWidth();case 13:case"end":return e.stop()}}),a)})))()},getStatusWidth:function(){var t=this.data.kgStatus,e=t.accompanimentVoice,a=void 0===e?0:e,n=t.microphoneVoice,r=void 0===n?0:n,s=this.maxStatusLeft/10*a,i=this.maxStatusLeft/10*r;this.setData({accompanyLeft:s,microphoneLeft:i})},setToneSandhi:function(t){var e=t.currentTarget.dataset.type,a=void 0===e?"":e,n=this.data.kgStatus.transitionVoice,r=void 0===n?0:n,s=0;"add"===a?(s=r+1)>10&&(s=10):(s=r-1)<1&&(s=0),this.setData({"kgStatus.transitionVoice":s}),this.setKgStatus("transitionVoice",s)},reLaunchIndex:function(){wx.reLaunch({url:"/modules/songrequest/pages/index/index?wecarId=".concat(n.default.wecarId)})},stopTouchMove:function(){return!1},setPlay:function(){var t=this.data.kgStatus.playStatus,e=(void 0===t?1:t)>1?1:2;this.setData({"kgStatus.playStatus":e}),this.setKgStatus("playStatus",e)},handleAgainTap:function(){this.setKgStatus("again",0),this.setData({scrollTop:0})},handleNextTap:function(){this.data.network?this.setKgStatus("next",0):wx.showToast({icon:"none",title:"网络状态不佳，加载失败"})},setKgStatus:function(t,r){var s=c.find((function(e){return e.key===t}))||{},i=s.cmd,o={cmd:void 0===i?"":i,kgStatusMessage:{}};o.kgStatusMessage[t]=r,o.kgStatusKey=t,o.kgStatusVal=r;var u=(new Date).getTime(),d=["accompanimentVoice","microphoneVoice","transitionVoice"].includes(t)?500:1e3;0!==s.getDate&&u-s.getDate<d&&(clearTimeout(s.timer),s.timer=null),s.getDate=u,s.timer=setTimeout((function(){a(e.default.mark((function t(){return e.default.wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.prev=0,t.next=3,n.default.setKgStatusMessage(o);case 3:t.next=7;break;case 5:t.prev=5,t.t0=t.catch(0);case 7:case"end":return t.stop()}}),t,null,[[0,5]])})))()}),d)},handleWrapTap:function(){var t=this.data,e=t.showCadence,a=void 0!==e&&e,n=t.showNotSong,r=void 0!==n&&n;a&&this.setData({showCadence:!1}),r&&this.reLaunchIndex()},tmsAutoReport:!0,tmsReportEvents:[{name:"navBarAttached",type:"bind:navBarAttached"},{name:"handleWrapTap",type:"catch:tap"},{name:"openWalkers",type:"catch:tap"},{name:"openCadence",type:"catch:tap"},{name:"showLyrics",type:"catch:tap"},{name:"openSongList",type:"catch:tap"},{name:"handleAgainTap",type:"catch:tap"},{name:"setPlay",type:"catch:tap"},{name:"handleNextTap",type:"catch:tap"},{name:"syncSongList",type:"bind:syncSongList"},{name:"handleCadence",type:"catch:tap"},{name:"setToneSandhi",type:"catch:tap"},{name:"reLaunchIndex",type:"catch:tap"}]});
},{isPage:true,isComponent:true,currentFile:'modules/songrequest/pages/musicdesk/musicdesk.js'});require("modules/songrequest/pages/musicdesk/musicdesk.js");