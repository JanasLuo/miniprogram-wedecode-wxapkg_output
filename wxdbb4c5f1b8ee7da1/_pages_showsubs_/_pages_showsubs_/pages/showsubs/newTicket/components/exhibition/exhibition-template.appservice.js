$gwx14_XC_72=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_72 || [];
function gz$gwx14_XC_72_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'showList']])
Z([3,'index'])
Z([[7],[3,'allHasDiscount']])
Z([3,'hintToSellEvent'])
Z([3,'selectItemEvent'])
Z([3,'showDelayEvent'])
Z([3,'stockRegistrationEvent'])
Z([[7],[3,'isGroup']])
Z([[6],[[7],[3,'item']],[3,'showNote']])
Z([[7],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'showStatus']])
Z([[6],[[7],[3,'item']],[3,'ticketList']])
Z([[6],[[7],[3,'item']],[3,'showName']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_72_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_72=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_72=true;
var x=['./pages/showsubs/newTicket/components/exhibition/exhibition-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_72_1()
var o8Y=_v()
_(r,o8Y)
var x9Y=function(fAZ,o0Y,cBZ,gg){
var oDZ=_mz(z,'exhibition-card',['allHasDiscount',2,'bind:hintToSellEvent',1,'bind:selectItemEvent',2,'bind:showDelayEvent',3,'bind:stockRegistrationEvent',4,'isGroup',5,'label',6,'showIndex',7,'showStatus',8,'ticketList',9,'title',10],[],fAZ,o0Y,gg)
_(cBZ,oDZ)
return cBZ
}
o8Y.wxXCkey=4
_2z(z,0,x9Y,e,s,gg,o8Y,'item','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_72";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_72();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/newTicket/components/exhibition/exhibition-template.wxml'] = [$gwx14_XC_72, './pages/showsubs/newTicket/components/exhibition/exhibition-template.wxml'];else __wxAppCode__['pages/showsubs/newTicket/components/exhibition/exhibition-template.wxml'] = $gwx14_XC_72( './pages/showsubs/newTicket/components/exhibition/exhibition-template.wxml' );
	;__wxRoute = "pages/showsubs/newTicket/components/exhibition/exhibition-template";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/newTicket/components/exhibition/exhibition-template.js";define("pages/showsubs/newTicket/components/exhibition/exhibition-template.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t};getApp();Component({properties:{showList:{type:Object},defaultSelected:{type:Boolean},defaultSelectedItem:{type:Object},allHasDiscount:{type:Boolean},isGroup:{type:Boolean}},data:{name:"exhibition-template",currentIndex:-1,currentShowIndex:-1},ready:function(){this.data.defaultSelected&&this.defaultSelectItem()},detached:function(){},methods:{selectItemEvent:function(e){var n=this,i=e.detail,s=i.index,o=i.showIndex,a=this.data,c=a.currentShowIndex,r=a.currentIndex,d=a.showList,h=d[o].showId;if(c!==o||s!==r){var l=d[o].ticketList[s];c>=0&&r>=0?this.unSelectItemEvent(r,c).then((function(){d[o].ticketList[s].select=!0,n.setData({showList:d,currentShowIndex:o,currentIndex:s,showId:h})})):(d[o].ticketList[s].select=!0,this.setData({showList:d,currentShowIndex:o,currentIndex:s,showId:h})),this.triggerEvent("selectItemEvent",{item:t({},l,{showId:h})})}},unSelectItemEvent:function(t,e){var n=this;return new Promise((function(i){var s=n.data.showList;s[e].ticketList[t].select=!1,n.setData({showList:s},(function(){i()}))}))},defaultSelectItem:function(){var t=this.data.defaultSelectedItem,e={index:t.ticketIndex,showIndex:t.showIndex};this.selectItemEvent({detail:e})},stockRegistrationEvent:function(t){var e=t.detail,n=e.showIndex,i=e.ticketId,s=this.data.showList[n].showId;this.triggerEvent("openRegistrationEvent",{item:{ticketId:i,showId:s}})},hintToSellEvent:function(t){var e={onSaleTime:t.detail.onSaleTime};this.triggerEvent("hintToSellEvent",e)},showDelayEvent:function(t){this.triggerEvent("openShowDelayClick")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/newTicket/components/exhibition/exhibition-template.js'});require("pages/showsubs/newTicket/components/exhibition/exhibition-template.js");