$gwx10_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx10_XC_8 || [];
function gz$gwx10_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'=='],[[7],[3,'status']],[1,10]],[[2,'!'],[[7],[3,'seatOrderId']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx10_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx10_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx10_XC_8=true;
var x=['./pages/membercard/new-status.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx10_XC_8_1()
var lMF=e_[x[0]].j
var aNF=_v()
_(r,aNF)
if(_oz(z,0,e,s,gg)){aNF.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
aNF.wxXCkey=1
lMF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx10_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx10_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/membercard/new-status.wxml'] = [$gwx10_XC_8, './pages/membercard/new-status.wxml'];else __wxAppCode__['pages/membercard/new-status.wxml'] = $gwx10_XC_8( './pages/membercard/new-status.wxml' );
	;__wxRoute = "pages/membercard/new-status";__wxRouteBegin = true;__wxAppCurrentFile__="pages/membercard/new-status.js";define("pages/membercard/new-status.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),a=void 0;e.MoviePage({data:{status:5,statusDesc:"正在开卡中，请稍后刷新查看结果",statusName:"开卡中...",iconType:"waiting",btnText:"刷新结果",btnFuncName:"fetchState",orderId:"",cardId:"",seatOrderId:"",cinemaId:"",source:""},onLoad:function(e){var a=e.cinemaId,t=e.seatOrderId;this.options=e,this.setData({orderId:e.disorderId,cardId:e.crystalCardId,cinemaId:a&&"undefined"!=a?a:"",seatOrderId:t&&"undefined"!=t?t:"",source:e.source}),this.fetchState()},onUnload:function(){a&&clearTimeout(a)},fetchState:function(){var t=this,d=this.data.seatOrderId;this.loading(!0),a&&clearTimeout(a),e.request().get("/crystal/crystal/show/apply/status.json").query({applyOrderId:this.data.orderId,crystalCardId:this.data.cardId,channelId:e.channelId,cinemaId:this.options.cinemaId}).header({"content-type":"application/json",token:e.$user.token}).host("api").ta().end().then((function(e){if(200===e.statusCode&&e.body.success){var r=e.body.data,s=void 0,i=void 0,n=void 0;switch(r.applyStatus){case 5:s="waiting",i="刷新结果",n="fetchState",a=setTimeout(t.fetchState,2e3);break;case 10:s="success",i=d?"继续购票":"查看影城卡",n=d?"toOrder":"detail";break;case 20:s="info",i="重新购买",n="detail"}t.setData({status:r.applyStatus||"",statusName:r.applyDesc||"",statusDesc:r.desc||"",iconType:s,btnText:i,btnFuncName:n})}else t.reportError({message:"获取折扣卡状态出错",res:e})})).then((function(){t.loading(!1)})).catch((function(e){t.handleError(e),t.loading(!1)}))},detail:function(){var e=this.data,a=e.cardId,t=e.seatOrderId,d=e.cinemaId;wx.redirectTo({url:"new-card?crystalCardId="+a+"&seatOrderId="+t+"&cinemaId="+d})},toOrder:function(){for(var a=e.pages(),t=0,d=0;d<a.length;d++){var r=a[d];if("pages/order/buy"===r.route&&r.options.orderId===this.data.seatOrderId){t=a.length-1-d;break}}t?wx.navigateBack({delta:t}):wx.redirectTo({url:"/pages/order/buy?orderId="+this.data.seatOrderId+"&cinemaId="+this.data.cinemaId})},buy:function(){+this.data.cinemaId?wx.redirectTo({url:"/pages/cinemasub/cinema?cinemaId="+this.data.cinemaId}):wx.switchTab({url:"/pages/movie/index"})},buyGoods:function(){var e=this.data.cinemaId,a=this.options,t=a.dealId,d=a.index,r=a.refer_page;e?wx.redirectTo({url:"/pages/goods/buy?cinemaId="+e+"&dealId="+t+"&index="+d+"&refer_page="+r}):wx.switchTab({url:"/pages/movie/index"})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/membercard/new-status.js'});require("pages/membercard/new-status.js");