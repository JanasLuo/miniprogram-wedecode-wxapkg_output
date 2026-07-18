$gwx14_XC_73=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_73 || [];
function gz$gwx14_XC_73_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_73_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_73_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_73_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'play'])
Z([[6],[[7],[3,'showData']],[3,'showList']])
Z([3,'index'])
Z([3,'selectShow'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'flagLabel']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'flagType']],[1,'']])
Z([[6],[[7],[3,'item']],[3,'select']])
Z([[6],[[7],[3,'item']],[3,'showStatus']])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'status']],[1,'']])
Z([[2,'&&'],[[7],[3,'ticketData']],[[2,'>'],[[6],[[7],[3,'ticketData']],[3,'length']],[1,0]]])
Z([3,'play-ticket'])
Z([[2,'!'],[[7],[3,'ticketKinds']]])
Z([[7],[3,'ticketData']])
Z(z[2])
Z([3,'play-ticket-content-group'])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'ticketList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'ticketList']],[3,'length']],[1,0]]],[[2,'>'],[[7],[3,'ticketKinds']],[1,0]]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'ticketList']],[[2,'>'],[[6],[[6],[[7],[3,'item']],[3,'ticketList']],[3,'length']],[1,0]]])
Z([3,'ticketindex'])
Z([3,'ticket'])
Z([[6],[[7],[3,'item']],[3,'ticketList']])
Z(z[19])
Z([3,'selectTicket'])
Z(z[4])
Z([[7],[3,'ticket']])
Z([[7],[3,'ticketindex']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'flagLabel']],[1,'']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'flagType']],[1,'']])
Z([[6],[[7],[3,'ticket']],[3,'select']])
Z([[2,'||'],[[6],[[7],[3,'ticket']],[3,'status']],[1,'']])
Z([3,'play-show-card-content-wrapper'])
Z([[6],[[7],[3,'ticket']],[3,'ticketPrice']])
Z([3,'play-show-card play-ticket-card'])
Z([[2,'>'],[[6],[[7],[3,'ticket']],[3,'setNumber']],[1,1]])
Z(z[34])
Z([[6],[[7],[3,'ticket']],[3,'ticketName']])
Z([[2,'&&'],[[7],[3,'ticketDescription']],[[2,'==='],[[7],[3,'index']],[[7],[3,'currentIndex']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_73_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_73_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_73=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_73=true;
var x=['./pages/showsubs/newTicket/components/play-template/play-template.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_73_1()
var oFZ=_n('view')
_rz(z,oFZ,'class',0,e,s,gg)
var aHZ=_v()
_(oFZ,aHZ)
var tIZ=function(bKZ,eJZ,oLZ,gg){
var oNZ=_mz(z,'ticket-card',['bind:tap',3,'data-index',1,'data-item',2,'flagLabel',3,'flagType',4,'select',5,'showStatus',6,'status',7],[],bKZ,eJZ,gg)
_(oLZ,oNZ)
return oLZ
}
aHZ.wxXCkey=4
_2z(z,1,tIZ,e,s,gg,aHZ,'item','index','index')
var lGZ=_v()
_(oFZ,lGZ)
if(_oz(z,11,e,s,gg)){lGZ.wxVkey=1
var fOZ=_n('view')
_rz(z,fOZ,'class',12,e,s,gg)
var cPZ=_v()
_(fOZ,cPZ)
if(_oz(z,13,e,s,gg)){cPZ.wxVkey=1
}
var hQZ=_v()
_(fOZ,hQZ)
var oRZ=function(oTZ,cSZ,lUZ,gg){
var tWZ=_n('view')
_rz(z,tWZ,'class',16,oTZ,cSZ,gg)
var eXZ=_v()
_(tWZ,eXZ)
if(_oz(z,17,oTZ,cSZ,gg)){eXZ.wxVkey=1
}
var bYZ=_v()
_(tWZ,bYZ)
if(_oz(z,18,oTZ,cSZ,gg)){bYZ.wxVkey=1
var x1Z=_v()
_(bYZ,x1Z)
var o2Z=function(c4Z,f3Z,h5Z,gg){
var c7Z=_mz(z,'ticket-card',['bind:tap',23,'data-index',1,'data-ticket',2,'data-ticketindex',3,'flagLabel',4,'flagType',5,'select',6,'status',7],[],c4Z,f3Z,gg)
var o8Z=_n('view')
_rz(z,o8Z,'class',31,c4Z,f3Z,gg)
var l9Z=_v()
_(o8Z,l9Z)
if(_oz(z,32,c4Z,f3Z,gg)){l9Z.wxVkey=1
var tA1=_mz(z,'view',['slot',-1,'class',33],[],c4Z,f3Z,gg)
var eB1=_v()
_(tA1,eB1)
if(_oz(z,34,c4Z,f3Z,gg)){eB1.wxVkey=1
}
var bC1=_v()
_(tA1,bC1)
if(_oz(z,35,c4Z,f3Z,gg)){bC1.wxVkey=1
}
eB1.wxXCkey=1
bC1.wxXCkey=1
_(l9Z,tA1)
}
var a0Z=_v()
_(o8Z,a0Z)
if(_oz(z,36,c4Z,f3Z,gg)){a0Z.wxVkey=1
}
l9Z.wxXCkey=1
a0Z.wxXCkey=1
_(c7Z,o8Z)
_(h5Z,c7Z)
return h5Z
}
x1Z.wxXCkey=4
_2z(z,21,o2Z,oTZ,cSZ,gg,x1Z,'ticket','ticketindex','ticketindex')
}
var oZZ=_v()
_(tWZ,oZZ)
if(_oz(z,37,oTZ,cSZ,gg)){oZZ.wxVkey=1
}
eXZ.wxXCkey=1
bYZ.wxXCkey=1
bYZ.wxXCkey=3
oZZ.wxXCkey=1
_(lUZ,tWZ)
return lUZ
}
hQZ.wxXCkey=4
_2z(z,14,oRZ,e,s,gg,hQZ,'item','index','index')
cPZ.wxXCkey=1
_(lGZ,fOZ)
}
lGZ.wxXCkey=1
lGZ.wxXCkey=3
_(r,oFZ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_73";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_73();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/newTicket/components/play-template/play-template.wxml'] = [$gwx14_XC_73, './pages/showsubs/newTicket/components/play-template/play-template.wxml'];else __wxAppCode__['pages/showsubs/newTicket/components/play-template/play-template.wxml'] = $gwx14_XC_73( './pages/showsubs/newTicket/components/play-template/play-template.wxml' );
	;__wxRoute = "pages/showsubs/newTicket/components/play-template/play-template";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/newTicket/components/play-template/play-template.js";define("pages/showsubs/newTicket/components/play-template/play-template.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var n in r)Object.prototype.hasOwnProperty.call(r,n)&&(t[n]=r[n])}return t},e=require("../../../../../scripts/utils"),r=require("../../constant"),n=(getApp(),Symbol.for("IS_SHOW"));Component({properties:{showData:{type:Object},ticketData:{type:Array},currentShowIndex:{type:Number,value:-1},ticketDescription:{type:String},showId:{type:String},ticketId:{type:String},currentIndex:{type:Number,value:-1},currentTicketIndex:{type:Number,value:-1},ticketKinds:{type:Number,value:0}},data:{selectShowProcess:!1,selectTicketProcess:!1},ready:function(){this.initShowList()},detached:function(){},methods:{initShowList:function(){},hintToSellEvent:function(t,r){var i={onSaleTime:t=(0,e.formatDate)(new Date(t),"M月d日 h时m分")};r===n&&(i.IS_SHOW=n),this.triggerEvent("hintToSellEvent",i)},selectShow:function(e){var i=this;return function(t){return function(){var e=t.apply(this,arguments);return new Promise((function(t,r){return function n(i,s){try{var c=e[i](s),a=c.value}catch(t){return void r(t)}if(!c.done)return Promise.resolve(a).then((function(t){n("next",t)}),(function(t){n("throw",t)}));t(a)}("next")}))}}(regeneratorRuntime.mark((function s(){var c,a,o,u,h,d,l,S,w;return regeneratorRuntime.wrap((function(s){for(;;)switch(s.prev=s.next){case 0:if((c=e.currentTarget.dataset.item).showStatus!==r.SHOW_STATUS.TO_SALE){s.next=5;break}i.hintToSellEvent(c.onSaleTime,n),s.next=29;break;case 5:if(e.currentTarget.dataset.item.showStatus!==r.SHOW_STATUS.DELAY){s.next=9;break}i.triggerEvent("openShowDelayClick"),s.next=29;break;case 9:if(e.currentTarget.dataset.item.showStatus!==r.SHOW_STATUS.CANCEL){s.next=13;break}return s.abrupt("return");case 13:if(!i.data.selectShowProcess){s.next=15;break}return s.abrupt("return");case 15:if(a=e.currentTarget.dataset,o=a.index,u=a.item,h=i.data,d=h.showData,l=h.currentShowIndex,o===l){s.next=29;break}return i.setData({selectShowProcess:!0,ticketDescription:""}),S=i.unSelectShow(d),(w=d.showList)[o].select=!0,S=t({},S,{showList:w}),i.setData({currentShowIndex:o,showData:S,showId:u.showId}),void 0,s.next=27,i.selectShowEvent(u.showId,o,S);case 27:s.sent&&setTimeout((function(){i.setData({selectShowProcess:!1})}),100);case 29:case"end":return s.stop()}}),s,i)})))()},selectShowEvent:function(t,e,r){var n=this;return new Promise((function(i){n.triggerEvent("selectShowEvent",{showId:t,currentShowIndex:e,showData:r,render:i})}))},unSelectShow:function(e){var r=this.data.currentShowIndex,n=e.showList;return r>-1&&n[r]&&(n[r].select=!1),t({},e,{showList:n})},selectTicket:function(t){if(!this.data.selectTicketProcess){this.setData({selectTicketProcess:!0});var e=t.currentTarget.dataset,r=e.index,n=e.ticketindex,i=e.ticket,s=this.data,c=s.ticketData,a=s.showId,o=s.ticketId;if(i.ticketId!==o)if("tosell"===i.status){if(!i.onSaleTime)return;this.hintToSellEvent(i.onSaleTime)}else if("lightdisable"===i.status)this.triggerEvent("openRegistrationEvent",{item:{ticketId:i.ticketId,showId:a}});else if("disable"===i.status);else{var u=this.unSelectTicket(c);u[r].ticketList[n].select=!0,this.setData({currentIndex:r,currentTicketIndex:n,ticketData:u,ticketDescription:i.ticketDescription||""}),this.triggerEvent("selectTicketEvent",{ticket:i,currentIndex:r,currentTicketIndex:n})}this.setData({selectTicketProcess:!1})}},unSelectTicket:function(t){var e=this.data,r=e.currentIndex,n=e.currentTicketIndex;return r>-1&&n>-1&&t[r]&&(t[r].ticketList[n].select=!1),t},resetCurrentTicket:function(t,e){this.setData({currentIndex:t,currentTicketIndex:e})},resetCurrentShow:function(t){this.setData({currentShowIndex:t})}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/newTicket/components/play-template/play-template.js'});require("pages/showsubs/newTicket/components/play-template/play-template.js");