$gwx78_XC_124=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_124 || [];
function gz$gwx78_XC_124_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_124_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_124_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_124_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'onEnter'])
Z([[7],[3,'imgUrl']])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'show']],[[2,'!'],[[7],[3,'showCouponNoticePopupVisible']]]],[[2,'!'],[[7],[3,'showActivityPopupVisible']]]])
Z([[7],[3,'to']])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_124_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_124_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_124=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_124=true;
var x=['./ticket/pages/ticket-portal/components/ad-popup/ad-popup.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_124_1()
var eTHB=_mz(z,'component-popup',['bind:onClose',0,'bind:onEnter',1,'imgUrl',1,'show',2,'to',3],[],e,s,gg)
_(r,eTHB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_124";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_124();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/ticket-portal/components/ad-popup/ad-popup.wxml'] = [$gwx78_XC_124, './ticket/pages/ticket-portal/components/ad-popup/ad-popup.wxml'];else __wxAppCode__['ticket/pages/ticket-portal/components/ad-popup/ad-popup.wxml'] = $gwx78_XC_124( './ticket/pages/ticket-portal/components/ad-popup/ad-popup.wxml' );
	;__wxRoute = "ticket/pages/ticket-portal/components/ad-popup/ad-popup";__wxRouteBegin = true;__wxAppCurrentFile__="ticket/pages/ticket-portal/components/ad-popup/ad-popup.js";define("ticket/pages/ticket-portal/components/ad-popup/ad-popup.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=i(require("../../mge")),e=require("../../../../common/tool/img-filter"),o=i(require("../../../../controller/index")),a=i(require("../../../../common/tool/storage"));function i(t){return t&&t.__esModule?t:{default:t}}o.default.getInstance();Component({properties:{dataInfo:{type:Object,value:{}},showCouponNoticePopupVisible:{type:Boolean,value:!0},showActivityPopupVisible:{type:Boolean,value:!0}},data:{show:!1,imgUrl:"",to:"",storageName:"",currentData:[],name:"dp_applet_ticket_popup"},ready:function(){this.getCurrentData(this.data.name)},methods:{_exist:function(){var t=a.default.get("popupDate"),e=!1;if(t){var o=new Date;t===o.getFullYear()+"/"+(o.getMonth()+1)+"/"+o.getDate()&&(e=!0)}return Object.keys(this.data.dataInfo).length&&!e},getCurrentData:function(o){var a=this.data.dataInfo||{},i=a.imgUrl,r=void 0===i?[]:i,n=a.redirectUrl,u=void 0===n?"":n,s=a.md,d=void 0===s?-999:s,l=a.resourceId,p=void 0===l?-999:l;this._exist(o)&&r.length&&""!==u?(this.setData({imgUrl:(0,e.fitImg)(r[0]),to:u,show:!0}),t.default.mvAdPopup({boothresource_id:d,booth_id:p,module:1})):this.setData({show:!1})},onEnter:function(){var e=this.data.dataInfo||{},o=e.md,i=void 0===o?-999:o,r=e.resourceId,n=void 0===r?-999:r;t.default.clickAdPopup(this,{boothresource_id:i,booth_id:n,module:1});var u=new Date,s=u.getFullYear()+"/"+(u.getMonth()+1)+"/"+u.getDate();a.default.setSync("popupDate",s),this.setData({show:!1})},onClose:function(){t.default.clickAdPopupClose(),this.setData({show:!1})}}});
},{isPage:false,isComponent:true,currentFile:'ticket/pages/ticket-portal/components/ad-popup/ad-popup.js'});require("ticket/pages/ticket-portal/components/ad-popup/ad-popup.js");