$gwx83_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_34 || [];
function gz$gwx83_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'height: 100vh'])
Z([[7],[3,'show']])
Z([[2,'?:'],[[2,'=='],[[6],[[7],[3,'pullFlow']],[3,'screen']],[1,0]],[1,'fill'],[1,'contain']])
Z([3,'player'])
Z([3,'video'])
Z([[7],[3,'poster']])
Z([[7],[3,'safeArea']])
Z([[2,'!'],[[7],[3,'clearScreen']]])
Z([[7],[3,'showMini']])
Z([[6],[[7],[3,'pullFlow']],[3,'videoUrl']])
Z([[2,'&&'],[[2,'==='],[[6],[[6],[[7],[3,'live']],[3,'author']],[3,'liveStatus']],[1,1]],[[2,'==='],[[6],[[7],[3,'live']],[3,'status']],[1,3]]])
Z([[7],[3,'live']])
Z([[7],[3,'pullFlow']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_34=true;
var x=['./pages/jd_live/components/liveRoom/replay/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_34_1()
var f7H=_n('view')
_rz(z,f7H,'style',0,e,s,gg)
var c8H=_mz(z,'player',['autoPlay',1,'fillMode',1,'id',2,'mode',3,'poster',4,'safeArea',5,'showControl',6,'showMini',7,'src',8],[],e,s,gg)
var h9H=_v()
_(c8H,h9H)
if(_oz(z,10,e,s,gg)){h9H.wxVkey=1
}
h9H.wxXCkey=1
_(f7H,c8H)
var o0H=_mz(z,'status-bar',['live',11,'pullFlow',1],[],e,s,gg)
_(f7H,o0H)
_(r,f7H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/replay/index.wxml'] = [$gwx83_XC_34, './pages/jd_live/components/liveRoom/replay/index.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/replay/index.wxml'] = $gwx83_XC_34( './pages/jd_live/components/liveRoom/replay/index.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/replay/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/replay/index.js";define("pages/jd_live/components/liveRoom/replay/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}var t=require("../../../../../bases/component"),i=e(require("../../../self_npm/miniprogram-computed/index")),o=e(require("../../../emitter/index")),a=e(require("../../../utils/jumpUtils")),s=e(require("../../../utils/mping")),r=e(require("../live-behavior"));new t.JDComponent({behaviors:[i.default,r.default],properties:{poster:{type:String,value:""},liveId:{type:String,value:""},pullFlow:{type:Object,value:{}},show:{type:Boolean,value:!0}},watch:{show:function(e){e&&this.getShareInfo(),e&&this.player?this.player.play():this.player&&this.player.pause()},live:function(e){e.liveId&&this.data.show&&(this.getShareInfo(),this.pageShowExpo())}},data:{safeArea:{top:0},top:0,clearScreen:!1},lifetimes:{ready:function(){this.player=this.selectComponent("#player"),this.properties.show&&this.player&&this.player.play(),this.initSafeArea()},detached:function(){this.pageHideExpo()}},pageLifetimes:{show:function(){var e=this.properties.show;e&&(this.pageShowExpo(),this.player&&this.player.play())},hide:function(){this.player&&this.player.pause(),this.pageHideExpo()}},methods:{pageShowExpo:function(){this.showPageExpo||(this.showPageExpo=!0,this.hidePageExpo=!1,this.enterTime=Date.now(),s.default.exposure({eventId:"W_jdgwxcx_LiveRoomEnterExpo",store:{live:this.data.live}}))},pageHideExpo:function(){if(!this.hidePageExpo&&this.enterTime){var e=Date.now()-this.enterTime;this.showPageExpo=!1,this.hidePageExpo=!0,this.enterTime=null,s.default.exposure({eventId:"W_jdgwxcx_LiveRoomLeaveExpo",store:{live:this.data.live},payload:{duration:e}})}},initSafeArea:function(){if("1"===this.properties.pullFlow.screen){var e=wx.getMenuButtonBoundingClientRect(),t=e.top,i=e.height;this.setData({safeArea:{top:t+i+40},top:t+i+40})}},showBag:function(e){"1"===this.data.pullFlow.screen&&this.setData({safeArea:{top:e.detail.show?0:this.data.top}})},onError:function(e){console.log(e)},onClearScreen:function(){var e=this;this.setData({clearScreen:!this.data.clearScreen},function(){console.log(e.data)})},jumpToLiveRoom:function(){var e=this;1===this.properties.live.author.liveStatus&&(o.default.trigger("changeShowMini",!1),this.$setTimeout(function(){a.default.navigateToLiveRoom({liveId:e.properties.live.author.liveId})},100))}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/replay/index.js'});require("pages/jd_live/components/liveRoom/replay/index.js");