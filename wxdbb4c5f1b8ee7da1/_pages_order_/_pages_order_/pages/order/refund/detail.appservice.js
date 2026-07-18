$gwx8_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx8_XC_13 || [];
function gz$gwx8_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx8_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx8_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx8_XC_13=true;
var x=['./pages/order/refund/detail.wxml','../../../tpl/_detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx8_XC_13_1()
var oPN=e_[x[0]].i
var cQN=e_[x[0]].j
_ai(oPN,x[1],e_,x[0],1,1)
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[2],e_,x[0],e,s,r,gg);
oPN.pop()
cQN.pop()
cQN.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[1],x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx8_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx8_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/order/refund/detail.wxml'] = [$gwx8_XC_13, './pages/order/refund/detail.wxml'];else __wxAppCode__['pages/order/refund/detail.wxml'] = $gwx8_XC_13( './pages/order/refund/detail.wxml' );
	;__wxRoute = "pages/order/refund/detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/order/refund/detail.js";define("pages/order/refund/detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{theme:e.$theme},val_cid:"c_mini_order_refund_detail",val_val:{user_id:e.$user.userId},onLoad:function(e){var t=this;this.setData(e),this.loading(),this.fetchRefundData().catch((function(e){return t.handleError(e,"page")})).then((function(){t.loading(!1)}))},fetchRefundData:function(){var t=this,n=this.data.orderId;return e.request().get("/queryorder/v1/refunddetail.json").header({token:e.$user.token}).query({token:e.$user.token,orderId:n,channelId:e.channelId}).host("api").ta().end().then((function(e){var n=e.body.data,o=n.refundInfo,a=n.myProgress,s=n.mtProgresses,r=n.showApplyRefundButton,i=o.totalMoney,u=o.cashierMoney,c=o.refundFee,l=o.cashierDetails,d=o.couponMoney,h=o.withPointCard,f=o.pointCardNum,p=o.pointCardNoSuffix,g=[],m=a||[],v=s||[],y=[],_=[];if(d&&y.push(d/100+"元代金券直接返回用户账户"),h&&y.push((f?f+"点退回礼品卡":"")+(p?"(尾号"+p+")":"")),u&&l)if(l.length>1)y.push(u/100+"元分"+l.length+"笔返回"),l.map((function(e,t){y.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),_.push("第"+(t+1)+"笔："+e.toAccounts.join(",")),g.push("第"+(t+1)+"笔："+e.time)}));else{var I=l[0],D=I.toAccounts,k=I.time;D&&D.length&&(1===D.length&&(d||h)?y.push("剩余金额退回"+D[0]):D.map((function(e){y.push(e)}))),g.push(k)}v.length>1?v.map((function(e,t){return e.text=_[t],e.progresses[0].nodes.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""})),e.nodes=e.progresses[0].nodes,e})):1===v.length&&(m=(m.slice(0,m.length-1)||[]).concat(v[0].progresses[0].nodes)),m.map((function(e){e.desc=e.desc.length?e.desc.join("").replace(/<\/?span>/g,""):""}));var j={totalMoney:{info:"退款金额",isMoney:!0,value:!!i,text:i/100+"元",remarks:c?"（已扣除手续费"+c/100+"元）":"",isFirst:!0},promoDetail:{info:"退款说明",value:!!l&&!!(l.filter((function(e){return e.promoDetail})).length>0),text:""+(l&&l.filter((function(e){return e.promoDetail})).length>0?l.map((function(e){return e.promoDetail})).join("，"):"")},accounts:{info:"退回账户",value:y.length&&(!!u||!!d)||!!h,isList:!0,textList:y},time:{info:"到账时间",value:g.length,isList:!0,textList:g},process:{mySteps:m,mtSteps:v},showApplyRefundButton:r};t.setData(j)}))},onShow:function(){var e=this,t=0;this.data.interval=setInterval((function(){t>=10?clearInterval(e.data.interval):(t++,e.fetchRefundData().catch((function(t){e.reportError({message:"核心业务-获取退款信息失败-"+t.message,error:{stack:t.stack,message:t.message}})})))}),3e3)},onHide:function(){clearInterval(this.data.interval)},onUnload:function(){clearInterval(this.data.interval)},phoneCall:function(e){var t=this;this.stats("b_movie_vsm7f595_mc"),wx.makePhoneCall({phoneNumber:e.target.dataset.num,success:function(){t.stats("b_movie_jk0lrc6a_mc")}})},gotoRefundApply:function(t){var n=this.data.orderId;e.goto("/pages/order/refund/apply?orderId="+n)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/order/refund/detail.js'});require("pages/order/refund/detail.js");