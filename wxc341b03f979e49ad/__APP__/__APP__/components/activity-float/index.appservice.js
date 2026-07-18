$gwx_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx_XC_4 || [];
function gz$gwx_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'icon-container'])
Z([[2,'!'],[[2,'!'],[[6],[[7],[3,'floatData']],[3,'icon']]]])
Z([[7],[3,'isShoppingPacket']])
Z([3,'onBoxClick'])
Z([3,'shopping-packet'])
Z([[7],[3,'countDownTxt']])
})(__WXML_GLOBAL__.ops_cached.$gwx_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx_XC_4=true;
var x=['./components/activity-float/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx_XC_4_1()
var o8C=_n('view')
_rz(z,o8C,'class',0,e,s,gg)
var c9C=_v()
_(o8C,c9C)
if(_oz(z,1,e,s,gg)){c9C.wxVkey=1
}
var o0C=_v()
_(o8C,o0C)
if(_oz(z,2,e,s,gg)){o0C.wxVkey=1
var lAD=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,5,e,s,gg)){aBD.wxVkey=1
}
aBD.wxXCkey=1
_(o0C,lAD)
}
var tCD=_n('slot')
_(o8C,tCD)
c9C.wxXCkey=1
o0C.wxXCkey=1
_(r,o8C)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['components/activity-float/index.wxml'] = [$gwx_XC_4, './components/activity-float/index.wxml'];else __wxAppCode__['components/activity-float/index.wxml'] = $gwx_XC_4( './components/activity-float/index.wxml' );
	;__wxRoute = "components/activity-float/index";__wxRouteBegin = true;__wxAppCurrentFile__="components/activity-float/index.js";define("components/activity-float/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/interopRequireDefault").default,t=require("../../utils/timeTool.js"),i=require("../../utils/nav.js"),a=e(require("../../utils/throttle.js")),n=require("./index.outlet.js"),r=n.onScroll,o=n.offScroll,l=require("../../api/analytics.js").event,s={externalClasses:["my-class"],properties:{imgUrl:{type:String,default:""},activityUrl:{type:String,default:""},activityId:{type:String,default:""},stid:{type:String,default:""},floatData:{type:Object,value:{}},lxLab:{type:Object,value:{}},bid:{type:Object,value:{mc:"b_waimai_gr9yx04z_mc",mv:"b_waimai_gr9yx04z_mv"}},isShow:{type:Boolean,value:!0},heightValue:{type:String,value:"bottom: 300rpx"},rightValue:{type:String,value:"right: 20rpx"}},data:{isShoppingPacket:!1,info:{},logInfo:{},countDownTxt:null,open:!0},leftTime:0,lxPrams:{},store:{},animateTimer:null,ready:function(){this.initScroll(),this.initFloat();var e=this.properties.lxLab;l({val_bid:this.properties.bid.mv,event_type:"view",val_lab:e})},detached:function(){clearTimeout(this.animateTimer),this.animateTimer=null,this.scrollListener&&o(this.scrollListener)},methods:{initScroll:function(){var e=this;this.scrollListener=r((function(){e.setData({open:!1}),clearTimeout(e.animateTimer),e.animateTimer=setTimeout((function(){clearTimeout(e.animateTimer),e.animateTimer=null,e.setData({open:!0})}),1e3)}))},initFloat:function(){var e=this.properties,t=e.lxLab,i=e.floatData;if(i&&i.response_info&&i.template_id&&"supermarket-give-red-packet-for-shopping"===i.template_id){var a=i.response_info||{},n=a&&a.expireTime,r=i.log_info||{};if(this.dialogType="supermarket-give-red-packet-for-shopping",this.lxPrams=t,n){var o=parseInt(+new Date/1e3,10);this.leftTime=a.expireTime>o?a.expireTime-o:0,this.startCountDown()}this.setData({info:a,logInfo:r,isShoppingPacket:n&&this.leftTime>0})}},onBoxClick:(0,a.default)((function(){var e=this.data,t=e.info,a=e.lxLab,n=e.isShoppingPacket;if(l({val_bid:this.properties.bid.mc,event_type:"click",val_lab:a}),n){var r="共".concat(t.count,"个红包，面额为：满").concat(t.thresholdAmount/100,"-").concat(t.amount/100,"，快去使用吧~");this.triggerEvent("clickCallBack",r)}else{var o=this.data.floatData.url;(0,i.goByScheme)(o)}}),300),startCountDown:function(){var e=this;this._cancelTimeCountDown(),this.timer=t.interval.setInterval((function(){if(e.leftTime>0){e.leftTime-=1;var i=e.leftTime,a=Math.floor(i/24/60/60),n=(0,t.timeCheck)(Math.floor(i/60/60)),r=(0,t.timeCheck)(Math.floor(i/60%60)),o=(0,t.timeCheck)(Math.floor(i%60));e.setData({countDownTxt:a>3?"".concat(a,"天"):"".concat(n,":").concat(r,":").concat(o)})}else e._cancelTimeCountDown(),e.setData({countDownTxt:"00:00:00",isShoppingPacket:!1})}),1e3)},_cancelTimeCountDown:function(){t.interval.clearInterval(this.timer),this.timer=null}}};require("../../npm/@sgfe/sg-replace-comp/index.js").component(s);
},{isPage:false,isComponent:true,currentFile:'components/activity-float/index.js'});require("components/activity-float/index.js");