$gwx13_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx13_XC_5 || [];
function gz$gwx13_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx13_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx13_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx13_XC_5=true;
var x=['./pages/goods/refund/detail.wxml','../../../tpl/_detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx13_XC_5_1()
var t3F=e_[x[0]].i
var e4F=e_[x[0]].j
_ai(t3F,x[1],e_,x[0],1,1)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
t3F.pop()
e4F.pop()
e4F.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[1],x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx13_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx13_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/goods/refund/detail.wxml'] = [$gwx13_XC_5, './pages/goods/refund/detail.wxml'];else __wxAppCode__['pages/goods/refund/detail.wxml'] = $gwx13_XC_5( './pages/goods/refund/detail.wxml' );
	;__wxRoute = "pages/goods/refund/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/goods/refund/detail.js";define("pages/goods/refund/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp(),t={order_id:"",order_st:""};e.MoviePage({val_cid:"c_movie_4hi7q2k1",val_val:t,data:{theme:e.$theme},onLoad:function(e){var t=this;this.setData(e),this.loading(),this.fetchRefundData().catch((function(e){return t.handleError(e,"page")})).then((function(){t.loading(!1)}))},fetchRefundCouponList:function(){var t=this.data.orderId;return e.request().get("/goods/trade/order/"+t+"/refundCouponList.json").header({token:e.$user.token}).proxy("api").end().then((function(e){return e.body.data}))},fetchRefundData:function(){var n=this,o=this.data,s=o.orderId,r=o.code;return(r?Promise.resolve(r):this.fetchRefundCouponList().then((function(e){var t=Object.keys(e)[0];return n.data.code=t,t}))).then((function(t){return e.request().get("/goods/trade/refundDetail.json").header({token:e.$user.token}).query({orderId:s,couponCode:t}).host("api").ta().end()})).then((function(e){var o=e.body.data,r=o.refundInfo,a=o.myProgress,i=o.mtProgresses,d=o.refundComplete,u=o.status,c=r.totalMoney,h=r.cashierMoney,l=r.cashierDetails,f=r.couponMoney,p=r.balanceCardMoney,v=[],g=a||[],m=i||[],_=[],y=[];if(f=+f,h=+h,c=+c,p=+p,t.order_id=s,t.order_st=u,f&&_.push(f+"元代金券直接返回用户账户"),p&&_.push(p+"元猫享卡直接返回用户账户"),h&&l)if(l.length>1)_.push(h+"元分"+l.length+"笔返回"),l.map((function(e,t){_.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),y.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),v.push("第"+(t+1)+"笔："+e.time)}));else{var C=l[0],D=C.toAccounts,I=C.time;D&&D.length&&(1===D.length&&f?_.push("剩余金额退回"+D[0]):D.map((function(e){_.push(e)}))),I&&v.push(I)}m.length>1?m.map((function(e,t){return e.text=y[t],e.progresses[0].nodes.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""})),e.nodes=e.progresses[0].nodes,e})):1===m.length&&m[0].progresses&&(g=(g.slice(0,g.length-1)||[]).concat(m[0].progresses[0].nodes)),g.map((function(e){e.desc=e.desc&&e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):e.title}));var x={status:u,refundComplete:d,totalMoney:{info:"退款金额",isMoney:!0,value:!!parseFloat(c),text:c+"元",isFirst:!0},accounts:{info:"退回账户",value:_.length&&(!!h||!!f||!!p),isList:!0,textList:_},time:{info:"到账时间",value:v.length,isList:!0,textList:v},process:{mySteps:g,mtSteps:m}};n.setData(x)})).catch((function(e){n.handleError(e,"page"),n.reportError(e)}))},onReady:function(){},onShow:function(){var e=this,t=0;this.data.interval=setInterval((function(){t>=10?clearInterval(e.data.interval):(t++,e.fetchRefundData())}),3e3)},onHide:function(){clearInterval(this.data.interval)},onUnload:function(){clearInterval(this.data.interval)},onPullDownRefresh:function(){var e=this;this.fetchRefundData().then((function(t){return e.handleError(t)}))},phoneCall:function(e){var t=this,n=this.data,o=n.status,s=n.orderId;wx.makePhoneCall({phoneNumber:e.target.dataset.num,success:function(){t.stats("b_movie_ov9sdyxs_mc",{order_id:s,order_st:o})}}),this.stats("view","b_movie_xl3s4org_mv",{order_id:s,order_st:o})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/goods/refund/detail.js'});require("pages/goods/refund/detail.js");