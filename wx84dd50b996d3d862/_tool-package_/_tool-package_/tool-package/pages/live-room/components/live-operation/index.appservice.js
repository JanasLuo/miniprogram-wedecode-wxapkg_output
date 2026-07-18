$gwx10_XC_71=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_71 || [];
function gz$gwx10_XC_71_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'operation__bar'])
Z([[7],[3,'goodsNum']])
Z([[2,'==='],[[7],[3,'roomStatus']],[1,1]])
Z(z[2])
Z([3,'likeClick'])
Z([3,'operation__item'])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'likeCount']],[1,0]],[[7],[3,'isLikeAnimation']]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_71_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_71=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_71=true;
var x=['./tool-package/pages/live-room/components/live-operation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_71_1()
var hAU=_n('view')
_rz(z,hAU,'class',0,e,s,gg)
var oBU=_v()
_(hAU,oBU)
if(_oz(z,1,e,s,gg)){oBU.wxVkey=1
}
var cCU=_v()
_(hAU,cCU)
if(_oz(z,2,e,s,gg)){cCU.wxVkey=1
}
var oDU=_v()
_(hAU,oDU)
if(_oz(z,3,e,s,gg)){oDU.wxVkey=1
var lEU=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var aFU=_v()
_(lEU,aFU)
if(_oz(z,6,e,s,gg)){aFU.wxVkey=1
}
aFU.wxXCkey=1
_(oDU,lEU)
}
oBU.wxXCkey=1
cCU.wxXCkey=1
oDU.wxXCkey=1
_(r,hAU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_71";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_71();	if (__vd_version_info__.delayedGwx) __wxAppCode__['tool-package/pages/live-room/components/live-operation/index.wxml'] = [$gwx10_XC_71, './tool-package/pages/live-room/components/live-operation/index.wxml'];else __wxAppCode__['tool-package/pages/live-room/components/live-operation/index.wxml'] = $gwx10_XC_71( './tool-package/pages/live-room/components/live-operation/index.wxml' );
	;__wxRoute = "tool-package/pages/live-room/components/live-operation/index";__wxRouteBegin = true;__wxAppCurrentFile__="tool-package/pages/live-room/components/live-operation/index.js";define("tool-package/pages/live-room/components/live-operation/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{roomStatus:{type:Number,value:1,observer:"channelInputText"},likeCount:{type:[String,Number],value:0},goodsNum:{type:Number,value:0},isMuted:{type:Boolean,value:!1},isRelation:{type:Boolean,value:!1}},data:{danmuSwitch:getApp().globalData.liveRoomDanmuSwitch,giveNum:0,isLikeAnimation:!1},methods:{openSeries:function(){this.triggerEvent("series")},clickChat:function(){this.data.danmuSwitch?wx.showToast({icon:"none",title:"评论系统升级中，暂无使用，给你带来不便还请谅解"}):(1!==this.data.roomStatus&&console.warn("直播结束"),this.data.isMuted&&console.warn("被禁言"),this.triggerEvent("send"))},clickCall:function(){this.data.danmuSwitch?wx.showToast({icon:"none",title:"功能升级中"}):this.triggerEvent("call")},likeClick:function(){var e=this;this.triggerEvent("like",{type:18,objectName:"AHLS:LikeMsg"});var t=this.data.giveNum+1;this.data.giveNum=t,this.setData({giveNum:t,isLikeAnimation:!0},(function(){setTimeout((function(){e.setData({isLikeAnimation:!1})}),1e3)}))},tranNumber:function(e,t){if(e*=1,isNaN(e))return"";if(t){if(e<1e4)return(Math.round(100*e)/100).toFixed(t);if(e<1e7)return(Math.round(e/100)/100).toFixed(t)+"万";if(e<1e8)return(Math.round(e/1e5)/100).toFixed(t)+"千万";if(e<1e9)return(Math.round(e/1e5)/100).toFixed(t)+"亿"}else{if(e<1e4)return e;if(e<1e5)return parseInt(e/1e3)/10+"万";if(e<1e7)return parseInt(e/1e4)+"万";if(e<1e8)return parseInt(e/1e7)+"千万";if(e<1e9)return parseInt(e/1e7)/10+"亿"}return parseInt(e/1e8)+"亿"}}});
},{isPage:false,isComponent:true,currentFile:'tool-package/pages/live-room/components/live-operation/index.js'});require("tool-package/pages/live-room/components/live-operation/index.js");