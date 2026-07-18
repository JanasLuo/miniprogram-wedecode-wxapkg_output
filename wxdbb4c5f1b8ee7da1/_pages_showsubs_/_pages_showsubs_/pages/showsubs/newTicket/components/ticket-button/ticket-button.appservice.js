$gwx14_XC_76=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_76 || [];
function gz$gwx14_XC_76_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_76_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_76_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_76_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'hasDiscount']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_76_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_76_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_76=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_76=true;
var x=['./pages/showsubs/newTicket/components/ticket-button/ticket-button.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_76_1()
var fM2=_v()
_(r,fM2)
if(_oz(z,0,e,s,gg)){fM2.wxVkey=1
}
fM2.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_76";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_76();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/newTicket/components/ticket-button/ticket-button.wxml'] = [$gwx14_XC_76, './pages/showsubs/newTicket/components/ticket-button/ticket-button.wxml'];else __wxAppCode__['pages/showsubs/newTicket/components/ticket-button/ticket-button.wxml'] = $gwx14_XC_76( './pages/showsubs/newTicket/components/ticket-button/ticket-button.wxml' );
	;__wxRoute = "pages/showsubs/newTicket/components/ticket-button/ticket-button";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/newTicket/components/ticket-button/ticket-button.js";define("pages/showsubs/newTicket/components/ticket-button/ticket-button.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();Component({properties:{price:{type:String||Number,value:"0"},fullPrice:{type:Number},disabled:{type:Boolean},hasDiscount:{type:Boolean},ticketId:{type:Number},showId:{type:Number},ticketNumber:{type:Number},projectId:{type:Number},assembleId:{type:Number},isGroup:{type:Boolean},activity:{type:Boolean}},data:{preventSubmit:!1},ready:function(){},detached:function(){},methods:{confirmTicket:function(t){var e=this;this.data.preventSubmit||this.data.disabled||(this.triggerEvent("confirmTicketEvent"),this.setData({preventSubmit:!0}),this.checkInventory().then((function(r){var i=r.body,n=i.code,o=i.data,a=i.msg;setTimeout((function(){return e.setData({preventSubmit:!1})}),1e3),200===n?(e.goOrder(),e.triggerEvent("submitFormId",t.detail)):1500===n?(e.triggerEvent("infoEvent",{msg:a}),e.triggerEvent("buyLimitEvent",{code:n}),o>0&&e.triggerEvent("changeNumberEvent",{ticketNumber:o})):e.triggerEvent("infoEvent",{msg:a||"系统君出错了~"})})).catch((function(t){e.triggerEvent("errEvent",{e:t})})))},checkInventory:function(){var e=this.data,r=e.ticketNumber,i=e.ticketId,n=e.projectId;return t.request().post("/maoyansh/myshow/ajax/v2/showTickets/validateStock").query({pId:n,ticketId:i,stock:r,token:t.$user.token,sellChannel:7}).end()},goOrder:function(){var t=this.data,e=t.projectId,r=t.ticketId,i=t.showId,n=t.ticketNumber,o=t.price,a=t.assembleId,c="/pages/showsubs/order/confirm?projectId="+e+"&showId="+i+"&ticketId="+r+"&count="+n+"&sum="+o;t.isGroup&&(c=c+"&assembleId="+a),t.activity&&(c+="&activity=true"),wx.navigateTo({url:c})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/newTicket/components/ticket-button/ticket-button.js'});require("pages/showsubs/newTicket/components/ticket-button/ticket-button.js");