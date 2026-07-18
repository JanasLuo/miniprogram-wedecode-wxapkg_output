$gwx15_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx15_XC_15 || [];
function gz$gwx15_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx15_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx15_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx15_XC_15=true;
var x=['./movie/pages/order/refund/detail.wxml','../../../tpls/_detail.wxml','/movie/tpls/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx15_XC_15_1()
var a2T=e_[x[0]].i
var t3T=e_[x[0]].j
_ai(a2T,x[1],e_,x[0],1,1)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
a2T.pop()
t3T.pop()
t3T.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[1],x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx15_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx15_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['movie/pages/order/refund/detail.wxml'] = [$gwx15_XC_15, './movie/pages/order/refund/detail.wxml'];else __wxAppCode__['movie/pages/order/refund/detail.wxml'] = $gwx15_XC_15( './movie/pages/order/refund/detail.wxml' );
	;__wxRoute = "movie/pages/order/refund/detail";__wxRouteBegin = true;__wxAppCurrentFile__="movie/pages/order/refund/detail.js";define("movie/pages/order/refund/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("movie",{privacyMode:!0});require("../../../scripts/movie.js"),require("../../../scripts/user.js");var t=require("../../../scripts/global.js");require("../../../scripts/page.js")({data:{theme:t.$theme},onLoad:function(e){var t=this;this.setData(e),this.loading(),this.fetchRefundData().catch((function(e){return t.handleError(e,"page")})).then((function(){t.loading(!1)}))},fetchRefundData:function(){var e=this,n=this.data.orderId;return t.request().get("/queryorder/v1/refunddetail.json").header({token:t.$user.token}).query({token:t.$user.token,orderId:n}).host("api").ta().end().then((function(t){var n=t.body.data,r=n.refundInfo,o=n.myProgress,a=n.mtProgresses,s=n.showApplyRefundButton,i=r.totalMoney,u=r.cashierMoney,c=r.refundFee,d=r.cashierDetails,l=r.couponMoney,p=r.withPointCard,h=r.pointCardNum,f=r.pointCardNoSuffix,g=[],m=o||[],v=a||[],y=[],j=[];if(l&&y.push(l/100+"元代金券直接返回用户账户"),p&&y.push((h?h+"点退回礼品卡":"")+(f?"(尾号"+f+")":"")),u&&d)if(d.length>1)y.push(u/100+"元分"+d.length+"笔返回"),d.map((function(e,t){y.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),j.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),g.push("第"+(t+1)+"笔："+e.time)}));else{var D=d[0],I=D.toAccounts,q=D.time;I&&I.length&&(1===I.length&&(l||p)?y.push("剩余金额退回"+I[0]):I.map((function(e){y.push(e)}))),g.push(q)}v.length>1?v.map((function(e,t){return e.text=j[t],e.progresses[0].nodes.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""})),e.nodes=e.progresses[0].nodes,e})):1===v.length&&(m=(m.slice(0,m.length-1)||[]).concat(v[0].progresses[0].nodes)),m.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""}));var x={totalMoney:{info:"退款金额",isMoney:!0,value:!!i,text:i/100+"元",remarks:c?"（已扣除手续费"+c/100+"元）":"",isFirst:!0},promoDetail:{info:"退款说明",value:!!d&&!!(d.filter((function(e){return e.promoDetail})).length>0),text:""+(d&&d.filter((function(e){return e.promoDetail})).length>0?d.map((function(e){return e.promoDetail})).join("，"):"")},accounts:{info:"退回账户",value:y.length&&(!!u||!!l)||!!p,isList:!0,textList:y},time:{info:"到账时间",value:g.length,isList:!0,textList:g},process:{mySteps:m,mtSteps:v},showApplyRefundButton:s};e.setData(x)}))},onShow:function(){var e=this,t=0;this.data.interval=setInterval((function(){t>=10?clearInterval(e.data.interval):(t++,e.fetchRefundData().catch((function(t){t.message="核心业务-获取退款信息失败",e.reportError(t)})))}),3e3)},onHide:function(){clearInterval(this.data.interval)},onUnload:function(){clearInterval(this.data.interval)},phoneCall:function(t){e.makePhoneCall({phoneNumber:t.target.dataset.num})},gotoRefundApply:function(){this.data.orderId;e.redirectTo({url:"/movie/pages/order/refund/apply?orderId="+this.data.id})}});
},{isPage:true,isComponent:true,currentFile:'movie/pages/order/refund/detail.js'});require("movie/pages/order/refund/detail.js");