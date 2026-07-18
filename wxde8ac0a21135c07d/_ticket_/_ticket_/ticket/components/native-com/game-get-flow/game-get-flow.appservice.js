$gwx78_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_30 || [];
function gz$gwx78_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'allTime']],[1,0]])
Z([3,'game-get-flow-btn'])
Z([[7],[3,'gameing']])
Z([[2,'!'],[[7],[3,'gameing']]])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_30=true;
var x=['./ticket/components/native-com/game-get-flow/game-get-flow.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_30_1()
var h1I=_v()
_(r,h1I)
if(_oz(z,0,e,s,gg)){h1I.wxVkey=1
var o2I=_n('view')
_rz(z,o2I,'class',1,e,s,gg)
var c3I=_v()
_(o2I,c3I)
if(_oz(z,2,e,s,gg)){c3I.wxVkey=1
}
var o4I=_v()
_(o2I,o4I)
if(_oz(z,3,e,s,gg)){o4I.wxVkey=1
}
c3I.wxXCkey=1
o4I.wxXCkey=1
_(h1I,o2I)
}
h1I.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/components/native-com/game-get-flow/game-get-flow.wxml'] = [$gwx78_XC_30, './ticket/components/native-com/game-get-flow/game-get-flow.wxml'];else __wxAppCode__['ticket/components/native-com/game-get-flow/game-get-flow.wxml'] = $gwx78_XC_30( './ticket/components/native-com/game-get-flow/game-get-flow.wxml' );
	;__wxRoute = "ticket/components/native-com/game-get-flow/game-get-flow";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/components/native-com/game-get-flow/game-get-flow.js";define("ticket/components/native-com/game-get-flow/game-get-flow.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("./fetch-data"),e=a(require("../../../common/WXAPI"));function a(t){return t&&t.__esModule?t:{default:t}}var n=a(require("../../../controller/index")).default.getInstance();Component({properties:{taskgroupKey:String,taskKey:String,gamePlaying:{type:Boolean,observer:function(t,e){t&&!e?(console.log("启动计时"),this.startTimeFn()):!t&&e&&(console.log("结束计时"),this.endTimeFn())}}},data:{gameInfo:{},currentTime:0,showTime:0,startT:0,endT:0,time:null,allTime:0,gameing:!0},attached:function(){this.setData({currentTime:0,startT:0,endT:0}),this.getGameInfo()},detached:function(){this.data.time&&clearTimeout(this.data.time)},methods:{startTimeFn:function(){var t=this;this.data.startT=Date.now(),this.eventLoop((function(){t.data.endT=Date.now();var e=t.data.endT-t.data.startT;t.data.startT=t.data.endT,t.data.currentTime+=e;var a=Math.ceil(Math.max(0,(1e3*Number(t.data.allTime)-t.data.currentTime)/1e3));t.setData({showTime:a,gameing:a>0})}))},endTimeFn:function(){this.data.time&&clearTimeout(this.data.time)},eventLoop:function(t){var e=this;t(),this.data.time=setTimeout((function(){e.eventLoop.call(e,t)}),200)},getGameInfo:function(){var e=this,a=n.get("$user");(0,t.getGameInfo)({taskGroupKey:this.data.taskgroupKey},{token:a.token}).then((function(t){var a=e.getDateInfo(t);a&&e.setData({showTime:a.value,allTime:a.value}),e.triggerEvent("myevent")})).catch((function(){}))},getDateInfo:function(t){var e=this;if(t.taskInfoResVos&&t.taskInfoResVos.length){var a=t.taskInfoResVos.find((function(t){return t.taskResVo.taskKey===e.data.taskKey}));return a&&a.taskResVo.ruleGroupResVo&&a.taskResVo.ruleGroupResVo.subRuleGroupVos&&a.taskResVo.ruleGroupResVo.subRuleGroupVos.length?a.taskResVo.ruleGroupResVo.subRuleGroupVos[0].ruleResVos.find((function(t){return"exposureDuration"===t.ruleCode})):null}},report:function(){var a=this,o=n.get("$user");(0,t.getReport)({taskGroupKey:this.data.taskgroupKey,taskKey:this.data.taskKey,taskType:4,userAction:{exposureCID:2,exposureDuration:this.data.allTime}},{token:o.token}).then((function(){a.back(),a.triggerEvent("gameover")})).catch((function(t){e.default.showToast({title:t||"请求失败"})}))},back:function(){e.default.showModal({content:"是否要返回游戏页面",showCancel:!0,confirm:function(){e.default.navigateBack()},cancel:function(){}})}}});
},{isPage:false,isComponent:true,currentFile:'ticket/components/native-com/game-get-flow/game-get-flow.js'});require("ticket/components/native-com/game-get-flow/game-get-flow.js");