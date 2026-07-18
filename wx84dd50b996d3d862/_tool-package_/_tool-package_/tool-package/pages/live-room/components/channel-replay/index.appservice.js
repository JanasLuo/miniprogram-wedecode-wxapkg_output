$gwx10_XC_63=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_63 || [];
function gz$gwx10_XC_63_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'itemdata']],[3,'videoHlsUrl']])
Z([3,'live__interaction'])
Z([[7],[3,'lawNumber']])
Z([[6],[[7],[3,'itemdata']],[3,'roomStatus']])
Z([[2,'==='],[[6],[[7],[3,'itemdata']],[3,'roomShowType']],[1,1]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_63_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_63=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_63=true;
var x=['./tool-package/pages/live-room/components/channel-replay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_63_1()
var fAS=_v()
_(r,fAS)
if(_oz(z,0,e,s,gg)){fAS.wxVkey=1
var cBS=_n('view')
_rz(z,cBS,'class',1,e,s,gg)
var hCS=_v()
_(cBS,hCS)
if(_oz(z,2,e,s,gg)){hCS.wxVkey=1
}
var cES=_n('live-operation')
_rz(z,cES,'roomStatus',3,e,s,gg)
_(cBS,cES)
var oDS=_v()
_(cBS,oDS)
if(_oz(z,4,e,s,gg)){oDS.wxVkey=1
}
hCS.wxXCkey=1
oDS.wxXCkey=1
_(fAS,cBS)
}
else{fAS.wxVkey=2
var oFS=_n('app-navbar')
_(fAS,oFS)
}
fAS.wxXCkey=1
fAS.wxXCkey=3
fAS.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_63";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_63();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/channel-replay/index.wxml'] = [$gwx10_XC_63, './tool-package/pages/live-room/components/channel-replay/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/channel-replay/index.wxml'] = $gwx10_XC_63( './tool-package/pages/live-room/components/channel-replay/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/channel-replay/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/channel-replay/index.js";define("tool-package/pages/live-room/components/channel-replay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../../../@babel/runtime/helpers/asyncToGenerator"),r=s(require("../../../../../requests/request.js")),a=s(require("../../../../../service/user.js")),i=s(require("../../../../../utils/util.js"));function s(e){return e&&e.__esModule?e:{default:e}}Component({options:{pureDataPattern:/^_/},properties:{itemdata:{type:[null,Object]}},data:{_playTime:0,isFullScreen:!1,lawNumber:""},lifetimes:{attached:function(){var e=getCurrentPages();this.$page=e[e.length-1],this.getLawNumber(),this.getLiveRoomCounts(),this.videoPlayer=wx.createVideoContext("videoPlayer",this);var t=this.data.itemdata,r=a.default.getUser();this.sendLiveStatus(),getApp().AH_STAT.Event.stat("evt","click","over_sowing_start_click",{typeid:1,userid:r?r.userid:0,sessionid:t.liveSessionId,roomber:t.roomId,anchor:t.memberInfo.authorId,orientation:t.roomShowType-1,sourceid:this.$page.data.sourceid})},detached:function(){this.sendLiveStatus()}},methods:{fullScreenClick:function(){this.data.isFullScreen?(this.setData({isFullScreen:!1}),this.videoPlayer.exitFullScreen()):(this.setData({isFullScreen:!0}),this.videoPlayer.requestFullScreen({direction:90})),this.sendLiveStatus()},bindPlayClick:function(){this.data._playTime=(new Date).getTime(),this.sendLiveStatus()},bindPauseClick:function(){this.sendLiveStatus()},sendLiveStatus:function(){var e=this.data,t=e._playTime,r=e.itemdata,a=e.isFullScreen,i=0;0===r.roomStatus?i=2:2===r.roomStatus&&(i=1);var s={typeid:i,model:1,pv:"view/home/replay/show",roomber:r.roomId,sessionid:r.liveSessionId,orientation:a?0:r.roomShowType-1,sourceid:this.$page.data.sourceid};if(r.livesectorid&&(s.classid=r.livesectorid),t){var n=(new Date).getTime();s.times=n-t}getApp().AH_STAT.Event.stat("evt","click","streaming_video_play_time_status",s)},getLawNumber:function(){var a=this;return t(e().mark((function t(){var i,s;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return i=a.data.itemdata.roomId,e.prev=1,e.next=4,r.default.getLawNumber({data:{liveId:i}});case 4:if(!(s=e.sent).returncode){e.next=7;break}throw s;case 7:a.setData({lawNumber:s.result}),e.next=12;break;case 10:e.prev=10,e.t0=e.catch(1);case 12:case"end":return e.stop()}}),t,null,[[1,10]])})))()},getLiveRoomCounts:function(){var a=this;return t(e().mark((function t(){var s,n,o,u,d,c;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(a.data.itemdata&&a.data.itemdata.roomId){e.next=2;break}return e.abrupt("return");case 2:return s=a.data,n=s.itemdata,o=n.roomId,u=n.memberInfo.extendObj,d=s.liveCount,e.prev=3,e.next=6,r.default.getLiveRoomNumberOfPeople({data:{liveId:o,count:d||u.livelookcount}});case 6:if(!(c=e.sent).returncode){e.next=9;break}throw c;case 9:a.setData({liveCount:c.result}),a.triggerEvent("extend",{countStr:"".concat(i.default.handelViewCount(c.result,1),"人次"),count:c.result}),e.next=16;break;case 13:e.prev=13,e.t0=e.catch(3),console.error(e.t0);case 16:case"end":return e.stop()}}),t,null,[[3,13]])})))()}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/channel-replay/index.js'});require("tool-package/pages/live-room/components/channel-replay/index.js");