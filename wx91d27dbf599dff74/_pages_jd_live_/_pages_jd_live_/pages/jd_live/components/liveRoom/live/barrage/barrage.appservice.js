$gwx83_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx83_XC_22 || [];
function gz$gwx83_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'barrage']],[3,'content']])
})(__WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx83_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx83_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx83_XC_22=true;
var x=['./pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx83_XC_22_1()
var bQF=_v()
_(r,bQF)
if(_oz(z,0,e,s,gg)){bQF.wxVkey=1
}
bQF.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx83_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx83_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'] = [$gwx83_XC_22, './pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'];else __wxAppCode__['pages/jd_live/components/liveRoom/live/barrage/barrage.wxml'] = $gwx83_XC_22( './pages/jd_live/components/liveRoom/live/barrage/barrage.wxml' );
	;__wxRoute = "pages/jd_live/components/liveRoom/live/barrage/barrage";__wxRouteBegin = true;__wxAppCurrentFile__="pages/jd_live/components/liveRoom/live/barrage/barrage.js";define("pages/jd_live/components/liveRoom/live/barrage/barrage.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../../../bases/component"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../../self_npm/miniprogram-computed/index"));new e.JDComponent({behaviors:[a.default],watch:{chat:function(e){e&&e.body&&this.data.agreementList.includes(e.body.type)&&this.pushBarrage(e)},barrageList:function(e){e.length>100&&this.setData({barrageList:e.slice(e.length-100,e.length)})}},properties:{chat:{type:Object,value:{}}},data:{barrageNullInterval:null,barrageMessage:{},barrageList:[],agreementList:["join_live_broadcast_summary","viewer_get_coupon","viewer_buy_product_summary","viewer_add_product_to_cart","viewer_draw_viewer","viewer_share_live","pay_attention_to_anchor","anchor_lottery_info"]},methods:{pushBarrage:function(e){switch(e.body.type){case"join_live_broadcast_summary":this.data.barrageList.push({content:e.body.content,type:e.body.type});break;case"viewer_buy_product_summary":this.data.barrageList.push({nickName:e.body.nickName,content:"等"+e.body.number+"人正在购买",type:e.body.type});break;case"viewer_get_coupon":this.data.barrageList.push({nickName:e.body.nickName,content:"领取了优惠券",type:e.body.type});break;case"viewer_add_product_to_cart":this.data.barrageList.push({nickName:e.body.nickName,content:"将"+e.body.sort+"宝贝加入购物车",type:e.body.type});break;case"viewer_draw_viewer":this.data.barrageList.push({nickName:e.body.nickName0,content:"带来了TA的好友"+e.body.nickName1,type:e.body.type});break;case"viewer_share_live":this.data.barrageList.push({nickName:e.body.nickName,content:"分享了直播间",type:e.body.type});break;case"pay_attention_to_anchor":this.data.barrageList.push({nickName:e.body.nickName,content:"关注了主播",type:e.body.type});break;case"anchor_lottery_info":this.data.barrageList.push({nickName:e.body.data.nickName,content:"抽中了大奖",type:e.body.type});break;default:this.data.barrageList.push({nickName:e.body.nickName,content:e.body.content,type:e.body.type})}}},lifetimes:{attached:function(){var e=this;e.data.barrageNullInterval=this.$setInterval(function(){e.setData({barrage:{}},function(){e.data.barrageList.length>0&&e.setData({barrage:e.data.barrageList.shift()},function(){this.$clearTimeout(e.data.barrageInterval)})})},2e3)},detached:function(){this.data.barrageNullInterval&&this.$clearInterval(this.data.barrageNullInterval)}}});
},{isPage:false,isComponent:true,currentFile:'pages/jd_live/components/liveRoom/live/barrage/barrage.js'});require("pages/jd_live/components/liveRoom/live/barrage/barrage.js");