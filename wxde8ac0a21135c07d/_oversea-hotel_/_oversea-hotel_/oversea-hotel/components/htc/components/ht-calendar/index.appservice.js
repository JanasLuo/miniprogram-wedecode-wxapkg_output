$gwx52_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx52_XC_12 || [];
function gz$gwx52_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx52_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx52_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx52_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([3,'height: 85%;'])
Z([1,false])
Z([[7],[3,'show']])
Z([3,'ht-calendar'])
Z(z[0])
Z([3,'close'])
Z([3,'onScroll'])
Z([a,[3,'scroll-view '],[[2,'?:'],[[2,'||'],[[2,'!'],[[7],[3,'isDoubleCheck']]],[[7],[3,'checkOutDate']]],[1,''],[1,'bottom-none']]])
Z([1,true])
Z([[7],[3,'panel']])
Z([3,'month'])
Z([3,'chilIndex'])
Z([3,'chilItem'])
Z([[6],[[7],[3,'item']],[3,'days']])
Z([3,'chilItem.formatDate'])
Z([3,'onClick'])
Z([3,'day'])
Z([[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'chilIndex']],[1,7]],[1,0]],[1,'topLeft'],[[2,'?:'],[[2,'==='],[[2,'%'],[[7],[3,'chilIndex']],[1,7]],[1,6]],[1,'topRight'],[1,'top']]])
Z([[2,'?:'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[[7],[3,'startTips']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]],[[7],[3,'endTips']],[1,'']]])
Z([[2,'||'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[[7],[3,'startTips']]],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]],[[7],[3,'endTips']]]])
Z([3,'onSelect'])
Z([a,[3,'item '],[[2,'?:'],[[6],[[7],[3,'chilItem']],[3,'disable']],[1,'disable'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[1,'start'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[[2,'!'],[[7],[3,'isDoubleCheck']]]],[1,'startend'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]],[1,'end'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]],[[2,'<'],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]]],[1,'range'],[1,'']]])
Z([[7],[3,'chilItem']])
Z([[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkInStamp']]])
Z([[2,'==='],[[6],[[7],[3,'chilItem']],[3,'timeStamp']],[[7],[3,'checkOutStamp']]])
Z([[2,'||'],[[2,'!'],[[7],[3,'isDoubleCheck']]],[[7],[3,'checkOutDate']]])
})(__WXML_GLOBAL__.ops_cached.$gwx52_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx52_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx52_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx52_XC_12=true;
var x=['./oversea-hotel/components/htc/components/ht-calendar/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx52_XC_12_1()
var cUC=_mz(z,'ht-modal-popup',['bind:CLOSE',0,'customStyle',1,'needTemplate',1,'show',2],[],e,s,gg)
var oVC=_n('view')
_rz(z,oVC,'class',4,e,s,gg)
var aXC=_mz(z,'ht-icon',['bind:TAP',5,'type',1],[],e,s,gg)
_(oVC,aXC)
var tYC=_mz(z,'scroll-view',['bindscroll',7,'class',1,'scrollY',2],[],e,s,gg)
var eZC=_v()
_(tYC,eZC)
var b1C=function(x3C,o2C,o4C,gg){
var c6C=_v()
_(o4C,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_mz(z,'ht-tooltip',['bindtap',16,'class',1,'placement',2,'title',3,'visible',4],[],c9C,o8C,gg)
var tCD=_mz(z,'view',['catchtap',21,'class',1,'data-value',2],[],c9C,o8C,gg)
var eDD=_v()
_(tCD,eDD)
if(_oz(z,24,c9C,o8C,gg)){eDD.wxVkey=1
}
var bED=_v()
_(tCD,bED)
if(_oz(z,25,c9C,o8C,gg)){bED.wxVkey=1
}
eDD.wxXCkey=1
bED.wxXCkey=1
_(aBD,tCD)
_(o0C,aBD)
return o0C
}
c6C.wxXCkey=4
_2z(z,14,h7C,x3C,o2C,gg,c6C,'chilItem','chilIndex','chilItem.formatDate')
return o4C
}
eZC.wxXCkey=4
_2z(z,10,b1C,e,s,gg,eZC,'item','index','month')
_(oVC,tYC)
var lWC=_v()
_(oVC,lWC)
if(_oz(z,26,e,s,gg)){lWC.wxVkey=1
}
lWC.wxXCkey=1
_(cUC,oVC)
_(r,cUC)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx52_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx52_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['oversea-hotel/components/htc/components/ht-calendar/index.wxml'] = [$gwx52_XC_12, './oversea-hotel/components/htc/components/ht-calendar/index.wxml'];else __wxAppCode__['oversea-hotel/components/htc/components/ht-calendar/index.wxml'] = $gwx52_XC_12( './oversea-hotel/components/htc/components/ht-calendar/index.wxml' );
	;__wxRoute = "oversea-hotel/components/htc/components/ht-calendar/index";__wxRouteBegin = true;__wxAppCurrentFile__="oversea-hotel/components/htc/components/ht-calendar/index.js";define("oversea-hotel/components/htc/components/ht-calendar/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t,e=(t=require("./utils"))&&t.__esModule?t:{default:t};var a="CONFIRM",i="CLOSE";Component({properties:{show:{type:Boolean,value:!1,observer:function(t){t&&this._initData()}},monthNumBeforeNow:{type:Number,value:0},startDate:{type:String,value:"",observer:function(){this._initData()}},endDate:{type:String,value:"",observer:function(){this._initData()}},isDoubleCheck:{type:Boolean,value:!0},disableRange:{type:Array,value:["before"]},startSelectedTitle:{type:String,value:"入住"},endSelectedTitle:{type:String,value:"离店"},title:{type:String,value:"选择日期"},timezoneOffset:{type:Number,value:480,observer:function(){this._initData()}},maxDate:{type:String,value:"3m"}},data:{weekList:["日","一","二","三","四","五","六"],panel:[],checkInDate:"",checkOutDate:"",checkInStamp:0,checkOutStamp:0,startTips:"",endTips:""},attached:function(){this._initData()},methods:{_initData:function(){var t=this.data,a=t.maxDate,i=t.monthNumBeforeNow,n=t.timezoneOffset,c=t.startDate,s=t.endDate,r=t.disableRange,u=t.isDoubleCheck,h=e.default.getAllPanelData(a,i,r,n),o=e.default.getTodayStamp(n),l=e.default.getStartStamp(c,n),p=e.default.dateFormat(new Date(l)),D=u?e.default.getEndStamp(s,n):0,d=u?e.default.dateFormat(new Date(D)):"",m=u?"":"共1晚";this.setData({panel:h,todayStamp:o,checkInStamp:l,checkOutStamp:D,checkInDate:p,checkOutDate:d,startTips:m,endTips:u?"共"+(D-l)/864e5+"晚":""})},onSelect:function(t){var e=t.currentTarget.dataset.value,a=e.timeStamp,i=e.disable,n=e.formatDate,c=this.data,s=c.isDoubleCheck,r=c.checkInStamp,u=c.checkOutStamp;if(i)return!1;s?(r&&u&&this.setData({checkInStamp:a,checkOutStamp:0,checkInDate:n,checkOutDate:"",startTips:"请选择离店日期",endTips:""}),r&&!u&&a<r&&this.setData({checkInStamp:a,checkOutStamp:0,checkInDate:n,checkOutDate:"",startTips:"请选择离店日期",endTips:""}),r&&!u&&a>r&&this.setData({checkOutStamp:a,checkOutDate:n,startTips:"",endTips:"共"+(a-r)/864e5+"晚"})):this.setData({checkInStamp:a,checkInDate:n,startTips:"共1晚"})},onConfirm:function(){var t=this.data,i=t.isDoubleCheck,n=t.checkInDate,c=t.checkOutDate;if(i){if(!c)return"请选择离店日期";this.triggerEvent(a,{checkInDate:e.default.formatDateYMD(n),checkOutDate:e.default.formatDateYMD(c)})}else this.triggerEvent(a,{checkInDate:e.default.formatDateYMD(n)})},onClose:function(){this.triggerEvent(i)},onScroll:function(){var t=this.data,e=t.startTips,a=t.endTips;(e||a)&&this.setData({startTips:"",endTips:""})}}});
},{isPage:false,isComponent:true,currentFile:'oversea-hotel/components/htc/components/ht-calendar/index.js'});require("oversea-hotel/components/htc/components/ht-calendar/index.js");