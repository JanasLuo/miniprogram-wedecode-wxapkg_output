$gwx15_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_10 || [];
function gz$gwx15_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_10=true;
var x=['./movie/pages/goods/refund/detail.wxml','../../../tpls/_detail.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_10_1()
var xYN=e_[x[0]].i
var oZN=e_[x[0]].j
_ai(xYN,x[1],e_,x[0],1,1)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
xYN.pop()
oZN.pop()
oZN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[1],x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/goods/refund/detail.wxml'] = [$gwx15_XC_10, './movie/pages/goods/refund/detail.wxml'];else __wxAppCode__['movie/pages/goods/refund/detail.wxml'] = $gwx15_XC_10( './movie/pages/goods/refund/detail.wxml' );
	;__wxRoute = "movie/pages/goods/refund/detail";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/goods/refund/detail.js";define("movie/pages/goods/refund/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../../scripts/movie.js"),require("../../../scripts/user.js");var t=require("../../../scripts/global.js"),n=require("../../../scripts/page.js");n({data:{theme:t.$theme},onLoad:function(e){var n=this;!t.isInit&&t.init(),t.user(),this.setData(e),this.loading(),this.fetchRefundData().catch((function(e){return n.handleError(e,"page")})).then((function(){n.loading(!1)}))},fetchRefundCouponList:function(){var e=this.data.orderId;return t.request().get("/proxy/goods/trade/order/"+e+"/refundCouponList.json").header({token:t.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).end().then((function(e){return e.body.data}))},fetchRefundData:function(){var e=this,n=this.data,o=n.orderId,s=n.code;return(s?Promise.resolve(s):this.fetchRefundCouponList().then((function(t){var n=Object.keys(t)[0];return e.data.code=n,n}))).then((function(e){return t.request().get("/hostproxy/goods/trade/refundDetail.json").header({token:t.$user.token,"x-host":"http://maoyanapi.vip.sankuai.com"}).query({orderId:o,couponCode:e}).end()})).then((function(t){var n=t.body.data,o=n.refundInfo,s=n.myProgress,a=n.mtProgresses,r=n.refundComplete,i=o.totalMoney,u=o.cashierMoney,c=o.cashierDetails,h=o.couponMoney,d=[],p=s||[],l=a||[],f=[],g=[];if(u=+u,i=+i,(h=+h)&&f.push(h+"元代金券直接返回用户账户"),u&&c)if(c.length>1)f.push(u+"元分"+c.length+"笔返回"),c.map((function(e,t){f.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),g.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),d.push("第"+(t+1)+"笔："+e.time)}));else{var m=c[0],v=m.toAccounts,y=m.time;v&&v.length&&(1===v.length&&h?f.push("剩余金额退回"+v[0]):v.map((function(e){f.push(e)}))),y&&d.push(y)}l.length>1?l.map((function(e,t){return e.text=g[t],e.progresses[0].nodes.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""})),e.nodes=e.progresses[0].nodes,e})):1===l.length&&l[0].progresses&&(p=(p.slice(0,p.length-1)||[]).concat(l[0].progresses[0].nodes)),p.map((function(e){e.desc=e.desc&&e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):e.title,e.time=e.time||""}));var j={refundComplete:r,totalMoney:{info:"退款金额",isMoney:!0,value:!!parseFloat(i),text:i+"元",isFirst:!0},accounts:{info:"退回账户",value:f.length&&(!!u||!!h),isList:!0,textList:f},time:{info:"到账时间",value:d.length,isList:!0,textList:d},process:{mySteps:p,mtSteps:l}};e.setData(j)})).catch((function(t){e.handleError(t,"page")}))},onReady:function(){},onShow:function(){var e=this,t=0;this.data.interval=setInterval((function(){t>=10?clearInterval(e.data.interval):(t++,e.fetchRefundData())}),3e3)},onHide:function(){clearInterval(this.data.interval)},onUnload:function(){clearInterval(this.data.interval)},onPullDownRefresh:function(){var e=this;this.fetchRefundData().then((function(t){return e.handleError(t)}))},phoneCall:function(t){e.makePhoneCall({phoneNumber:t.target.dataset.num})}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/goods/refund/detail.js'});require("movie/pages/goods/refund/detail.js");