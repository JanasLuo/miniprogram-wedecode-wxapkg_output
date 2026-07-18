$gwx97_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_34 || [];
function gz$gwx97_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_34=true;
var x=['./train/pages/free-order-sharing/components/activity-description/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_34_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/free-order-sharing/components/activity-description/index.wxml'] = [$gwx97_XC_34, './train/pages/free-order-sharing/components/activity-description/index.wxml'];else __wxAppCode__['train/pages/free-order-sharing/components/activity-description/index.wxml'] = $gwx97_XC_34( './train/pages/free-order-sharing/components/activity-description/index.wxml' );
	;__wxRoute = "train/pages/free-order-sharing/components/activity-description/index";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/free-order-sharing/components/activity-description/index.js";define("train/pages/free-order-sharing/components/activity-description/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({data:{descriptions:[{title:"参与须知",ps:["1. 购买火车票时，加购1元抽奖（产品），或火车票订单支付成功后在3天内邀请4位好友助力，均可参与此活动具备抽奖资格。","2. 每日20:00进行抽奖，中奖概率100%，奖品为火车票免单、2个抢票加速包、1元优惠券中的一种。","3. 每日20:00抽奖结束后，若抽中优惠券或抢票加速包，系统会自动发放至用户的美团账户中，可在购票时抵用等额票款，或抵用等额抢票加速服务。","4. 每日20:00抽奖结束后，若抽中免单，系统将在用户乘车出行次日通知用户并发起退款，可注意App通知或前往火车票订单详情页面查看中奖信息，出行前退票则默认放弃兑奖资格。","5. 参与抽奖活动的订单，若在当期抽奖前主动申请退票，则所获得的奖品只能为获得优惠券或抢票加速包，不包括免单。","6. 参与抽奖活动的订单，若在开奖前出票失败，1元抽奖（产品）退款，不参与本期抽奖。","7. 其他情况均不退1元抽奖（产品），以订单实际支付车票金额参与当期抽奖。","8. 参与活动的用户若存在任何不正当行为（包括但不限于恶意套现、机器作弊等），美团火车票有权取消其抽奖资格、或兑现获得的奖励。","9. 在法律允许的范围内，美团火车票有权对活动的规则及条款作出适当修改与调整。"]},{title:"特别说明",ps:["1. 抽中免单的订单车票必须被实际消费（即发车后真实出行），发车次日将全额退还该笔订单的实际支付票款，最高封顶500元（不含服务费、保险、优惠券、免单产品等增值服务费用）。","2. 抽中等额优惠券或抢票加速包的用户，可在美团app或小程序购买火车票时享受优惠，每张订单限用1张优惠券且不可与其它优惠券同享。"]}]}});
},{isPage:false,isComponent:true,currentFile:'train/pages/free-order-sharing/components/activity-description/index.js'});require("train/pages/free-order-sharing/components/activity-description/index.js");