$gwx45_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_41 || [];
function gz$gwx45_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[7],[3,'bannerData']]])
Z([3,'touchEnd'])
Z([3,'touchStart'])
Z([3,'touchMove'])
Z([3,'wrp'])
Z([a,[3,'top:'],[[2,'?:'],[[7],[3,'isMMP']],[[2,'-'],[[7],[3,'topHeight']],[1,76]],[[7],[3,'topHeight']]],[3,'rpx;']])
Z([[6],[[7],[3,'bannerData']],[3,'picUrl']])
Z([[9],[[8],'width',[1,'88rpx']],[[8],'height',[1,'88rpx']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_41=true;
var x=['./youxuan-sub-2/3238.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_41_1()
var o0R=_v()
_(r,o0R)
if(_oz(z,0,e,s,gg)){o0R.wxVkey=1
var fAS=_mz(z,'view',['bind:touchend',1,'bind:touchstart',1,'catch:touchmove',2,'class',3,'style',4],[],e,s,gg)
var cBS=_mz(z,'aebi',['isBlockImg',-1,'src',6,'webpConf',1],[],e,s,gg)
_(fAS,cBS)
_(o0R,fAS)
}
o0R.wxXCkey=1
o0R.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['youxuan-sub-2/3238.wxml'] = [$gwx45_XC_41, './youxuan-sub-2/3238.wxml'];else __wxAppCode__['youxuan-sub-2/3238.wxml'] = $gwx45_XC_41( './youxuan-sub-2/3238.wxml' );
	;__wxRoute = "youxuan-sub-2/3238";__wxRouteBegin = true;__wxAppCurrentFile__="youxuan-sub-2/3238.js";define("youxuan-sub-2/3238.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("./_api.js").qw.getApp,t=require("./_api.js").qw.Component,r=e().yx_req("./2ed2.js"),a=require("./24f9.js"),s=e().yx_req("./1fcc.js"),i=(e().yx_req("./b8a1.js")(t),e());(0,a.defineComponent)({properties:{bannerData:{type:Object,value:{picUrl:"",title:"",orderTime:"",pieceNum:"",listButton:[],orderId:"",poiIdStr:"",status:""}},topHeight:{type:Number,value:176}},data:{show:!1,isMMP:(0,s.isMMP)()},lifetimes:{ready:function(){var e=this,t=this.data.bannerData;if(t){var r=i.$store.getCacheValue("orderShareLastShowTime"),a=i.$store.getCacheValue("canOrderShareShowAgain"),s=Date.now();r&&!a||r&&s-r<=864e5||this.setData({show:!0},(function(){i.$lxLog.mv("b_youxuan_906wuyfv_mv",{order_id:t.orderId,order_st:t.status}),i.$store.setCache("orderShareLastShowTime",s,{expires:Number.MAX_SAFE_INTEGER}),r&&"forever"!==a||i.$store.setCache("canOrderShareShowAgain","week",{expires:604800}),e.bannerTimer=setTimeout((function(){e.setData({show:!1})}),5e3)}))}},detached:function(){this.bannerTimer&&clearTimeout(this.bannerTimer)}},methods:{onBtnClick:function(){var e=this.data.bannerData;r.log.info("[orderList]分享浮层点击",e),i.$lxLog.mc("b_youxuan_1jgvie9j_mc",{order_id:e.orderId,order_st:e.status}),i.$store.setCache("canOrderShareShowAgain","forever",{expires:Number.MAX_SAFE_INTEGER})},touchStart:function(e){this.startPos=e.touches[0].pageY||0,this.startTime=Date.now()},touchMove:function(e){(e.touches[0].pageY||0)>this.startPos&&(this.startPos=0,this.startTime=0)},touchEnd:function(e){var t=e.changedTouches[0].pageY||0,r=this.startPos-t,a=Date.now()-this.startTime;r>10&&a<400&&(this.setData({show:!1}),this.bannerTimer&&clearTimeout(this.bannerTimer))}}});
},{isPage:false,isComponent:true,currentFile:'youxuan-sub-2/3238.js'});require("youxuan-sub-2/3238.js");