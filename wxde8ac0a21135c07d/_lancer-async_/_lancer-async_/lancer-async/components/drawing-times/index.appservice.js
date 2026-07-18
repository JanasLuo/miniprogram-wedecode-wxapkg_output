$gwx14_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_23 || [];
function gz$gwx14_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_23=true;
var x=['./lancer-async/components/drawing-times/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_23_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['lancer-async/components/drawing-times/index.wxml'] = [$gwx14_XC_23, './lancer-async/components/drawing-times/index.wxml'];else __wxAppCode__['lancer-async/components/drawing-times/index.wxml'] = $gwx14_XC_23( './lancer-async/components/drawing-times/index.wxml' );
	;__wxRoute = "lancer-async/components/drawing-times/index";__wxRouteBegin = true;__wxAppCurrentFile__="lancer-async/components/drawing-times/index.js";define("lancer-async/components/drawing-times/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("lancer",{privacyMode:!0}),a=getApp(),r=a.Lancer.config;Component({properties:{secretId:{type:String,value:""},none:{type:String},additional:{type:String},drawText:{type:Object,value:function(){return{text:"剩余抽奖次数 #num# 次",size:30,color:"#aaa"}}},lancer:{type:Object,value:null}},observers:{secretId:function(){this.dataInit()}},data:{drawLotteryLimitType:"",drawLimitCount:-1,extraCountCanGain:1,fixedCount:1,drawTextString:""},attached:function(){this.getEnv();var t=this.data.lancer;this.listen=this.nextBtnClick.bind(this),this.getUserInfo(),t.event.on("game:nextBtnClick",this.listen)},detached:function(){clearTimeout(this.timer),this.timer=null,this.data.lancer.event.off("game:nextBtnClick",this.listen)},methods:{nextBtnClick:function(t){t.id===this.data.secretId&&this.dataInit()},getLogin:function(){var t=this;return new Promise((function(e){a.login?a.login((function(){var n=a.globalData,r=n.userId,i=n.token;e({userId:r,token:i}),t.data.lancer.event.emit("LOGIN"),console.log("登录成功了")}),(function(){e({userId:-1,token:""})})):e({userId:-1,token:""})}))},getUserInfo:function(){var n=arguments,r=this;return e(t().mark((function e(){var i,o,s,u,d,c;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(!(n.length>0&&void 0!==n[0]&&n[0])){t.next=11;break}return t.next=4,r.getLogin();case 4:i=t.sent,o=i.userId,s=i.token,r.userId=o,r.token=s,t.next=14;break;case 11:u=a.globalData,d=u.userId,c=u.token,r.userId=d,r.token=c;case 14:r.dataInit();case 15:case"end":return t.stop()}}),e)})))()},getData:function(){var t=this;return new Promise((function(e,n){t.openId?t.requestSecret(e,n):a.getOpenId&&a.getOpenId().then((function(a){t.openId=a,t.requestSecret(e,n)}))}))},dataInit:function(){var n=this;return e(t().mark((function e(){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(console.log("dataInit",n.userId),n.userId){t.next=5;break}return t.next=4,n.getUserInfo(!0);case 4:return t.abrupt("return");case 5:n.getData().then((function(t){if(0===t.code&&t.data){var e=t.data.drawLimitCount||t.data.extraCount||0,a=t.data.extraCountCanGain||0,r=n.handleText(e,a);n.setData({drawLimitCount:e,extraCountCanGain:a,fixedCount:t.data.fixedCount||0,drawLotteryLimitType:t.data.drawLotteryLimitType,drawTextString:r}),n.startRefresh()}else{var i,o,s=(null==t||null===(i=t.data)||void 0===i?void 0:i.extraCountCanGain)||0;o=1008===t.code?"99+":0;var u=n.handleText(o,s);n.setData({drawLimitCount:o,drawTextString:u})}}),(function(){var t=n.handleText(0,0);n.setData({drawLimitCount:0,drawTextString:t})}));case 6:case"end":return t.stop()}}),e)})))()},handleText:function(t,e){if(0!==t){var n=-1===t?"--":t;return this.data.drawText.text.replace("#num#",n)}return 0===t&&0!==e?this.data.additional:0===t&&0===e?this.data.none:void 0},requestSecret:function(t,e){var a="".concat(function(t){var e="";switch(t){case"test":e="http://mf.travel.test.meituan.com";break;case"staging":case"dev":e="http://test.i.meituan.com";break;default:e="https://cube.meituan.com"}return e}(this.env),"/topcube/api/toc/drawLottery/drawLotterySurplus");n.request({data:{drawLotterySecret:this.data.secretId,sourceType:"MEI_TUAN",userId:this.userId,ecube_sid:this.token,mini_program_token:this.token,openId:this.openId},url:a,success:function(e){t(e.data)},fail:function(t){e(t)}})},startRefresh:function(){var t=this;clearTimeout(this.timer),this.timer=setTimeout((function(){t.dataInit()}),3e3)},getEnv:function(){var t,e=this.data.lancer.pageInfo.pageId,n=void 0===e?"":e;"preview"===r.env.renderType?t="local":n.indexOf("test")>=0?t="test":n.indexOf("staging")>=0&&(t="staging"),this.env=t||"prod"}}});
},{isPage:false,isComponent:true,currentFile:'lancer-async/components/drawing-times/index.js'});require("lancer-async/components/drawing-times/index.js");