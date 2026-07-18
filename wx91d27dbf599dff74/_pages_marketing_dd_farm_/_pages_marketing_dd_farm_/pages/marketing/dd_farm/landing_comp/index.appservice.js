$gwx66_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx66_XC_0 || [];
function gz$gwx66_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'>'],[[7],[3,'process']],[1,0]])
})(__WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx66_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx66_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx66_XC_0=true;
var x=['./pages/marketing/dd_farm/landing_comp/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx66_XC_0_1()
var oB=_v()
_(r,oB)
if(_oz(z,0,e,s,gg)){oB.wxVkey=1
}
oB.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx66_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx66_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/marketing/dd_farm/landing_comp/index.wxml'] = [$gwx66_XC_0, './pages/marketing/dd_farm/landing_comp/index.wxml'];else __wxAppCode__['pages/marketing/dd_farm/landing_comp/index.wxml'] = $gwx66_XC_0( './pages/marketing/dd_farm/landing_comp/index.wxml' );
	;__wxRoute = "pages/marketing/dd_farm/landing_comp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/marketing/dd_farm/landing_comp/index.js";define("pages/marketing/dd_farm/landing_comp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../bases/component"),o=function(e){if(e&&e.__esModule)return e;var o={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(o[t]=e[t]);return o.default=e,o}(require("../../../../common/login/login")),t=require("../../../../common/navigator"),i=require("../../../../common/fe_report/drasdk"),n=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../api/JDReport/JDReport")),a="develop"===wx.getAccountInfoSync().miniProgram.envVersion?"https://beta-api.m.jd.com/client.action":"https://api.m.jd.com/client.action",s=n.default.init();new e.JDComponent({properties:{option:{type:Object,default:{}}},callProcess:0,data:{message:"活动加载中...",process:10},lifetimes:{ready:function(){var e=this;this.globalTimer=this.$setTimeout(function(){e.overTimeNotJump("ready")},1e4),this.init()},detached:function(){this.$clearTimeout(this.globalTimer)}},pageLifetimes:{show:function(){console.log("[landing-comp]","page onshow",this.data.option),s.pv({pageId:"Nongchang_middle"})}},methods:{init:function(){var e=this;this.globalTimer||(this.globalTimer=this.$setTimeout(function(){e.overTimeNotJump("init")},1e4)),console.log("[landing-comp]","init",this.data.option),this.setData({process:60}),this.callProcess=1,o.login({mode:"silent"}).then(function(){e.callProcess=2,e.doAssets()}).catch(function(t){e.callProcess=-1,o.doLogin({navigateType:"redirectTo",isNeedOfficialPin:!0}).then(function(){e.init()}).catch(function(){console.warn("[landing-comp]","login fail by silent",e.callProcess),e.callProcess=-2,e.clearOverTimer()})})},doAssets:function(){var e=this,o=this.data.option,t=o.taskId,i=o.inviteCode,n=o.taskType;this.setData({process:80,message:"正在助力..."});var s=Date.now();this.callProcess=3,wx.$request({method:"post",url:a,retry:0,color:!0,channel:"http-direct",timeout:5e3,verifyCode:"519fd",data:{appid:"hot_channel",functionId:"miniTask_ddFarmJump",body:JSON.stringify({taskId:t,inviteCode:i,taskType:n})},header:{"content-type":"application/x-www-form-urlencoded"}}).then(function(o){var t=o.body;e.callProcess=4,setTimeout(function(){e.callProcess=5,e.assetsHandle(t)},Math.max(600-(Date.now()-s),0)),e.exposure(t)}).catch(function(o){console.warn("[landing-comp]","request fail",o),e.assetsHandle({code:0,data:{jumpUrl:"/pages/index/index"},message:"助力失败，请稍后再试"})})},assetsHandle:function(e){var i=this,n=e.code,a=e.data,s=e.subCode,r=e.message;0==n&&a&&a.jumpUrl?setTimeout(function(){i.callProcess=6,i.clearOverTimer(),(0,t.goto)(a.jumpUrl,"redirectTo")},2e3):0==n&&102==s&&o.doLogin({navigateType:"redirectTo",isNeedOfficialPin:!0}).then(function(){i.init()}).catch(function(){console.warn("[landing-comp]","login fail by subCode",i.callProcess),i.clearOverTimer()}),r&&this.setData({process:100,message:r})},exposure:function(e){var o=this.properties.option,t=e||{},i=t.data,n=t.message,a=o.inviteCode,r=i||{},c=r.expoLabel,l=r.pin,d=r.unionId,u=r.uvrf,p=r.jumpUrl,m={nongchang_toast:n||null,project:{touchstone_expids:[c||null],project_code:"nongchang",page_code:p||null,user:{share_jdpin:a||null,uvrf:u||null,assit_jdpin:l||null,assit_time:Date.now(),assit_unionid:d||null}}};s.exposure({pageId:"Nongchang_middle",eid:"Nongchang_middle_Expo",eparam:m}),s.click({pageId:"Nongchang_middle",eid:"Nongchang_middle_FalseClick",eparam:m})},overTimeNotJump:function(e){console.warn("[landing-comp]","overTimeNotJump",this.callProcess,e),(0,i.draCustomErrorReport)({opId:2,process:this.callProcess})},clearOverTimer:function(){this.$clearTimeout(this.globalTimer),this.globalTimer=null}}});
},{isPage:false,isComponent:true,currentFile:'pages/marketing/dd_farm/landing_comp/index.js'});require("pages/marketing/dd_farm/landing_comp/index.js");