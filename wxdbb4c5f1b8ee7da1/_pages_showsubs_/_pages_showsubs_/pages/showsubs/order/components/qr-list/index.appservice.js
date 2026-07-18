$gwx14_XC_103=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx14_XC_103 || [];
function gz$gwx14_XC_103_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx14_XC_103_1)return __WXML_GLOBAL__.ops_cached.$gwx14_XC_103_1
__WXML_GLOBAL__.ops_cached.$gwx14_XC_103_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'list']],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,0]]])
Z([3,'qr-list'])
Z([[2,'&&'],[[2,'&&'],[[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]],[[7],[3,'currentItem']]],[[6],[[7],[3,'currentItem']],[3,'qrCode']]])
Z([[2,'&&'],[[7],[3,'currentItem']],[[6],[[7],[3,'currentItem']],[3,'qrCode']]])
Z([[6],[[7],[3,'currentItem']],[3,'statusUrl']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'currentItem']],[3,'statusUrl']]],[[7],[3,'showSendIcon']]])
Z([[7],[3,'currentItem']])
Z([3,'handleMove'])
Z([3,'flex-box'])
Z([3,'handleLeft'])
Z([3,'left'])
Z([[2,'>'],[[6],[[7],[3,'list']],[3,'length']],[1,1]])
Z([3,'middle'])
Z(z[6])
Z([3,''])
Z([[7],[3,'isPartRefund']])
Z(z[6])
Z([[2,'==='],[[6],[[7],[3,'currentItem']],[3,'status']],[1,1]])
Z([3,'handleRight'])
Z([3,'right'])
Z(z[11])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'textCode']],[[2,'!'],[[2,'&&'],[[7],[3,'isPartRefund']],[[6],[[7],[3,'currentItem']],[3,'refunded']]]]])
Z([[7],[3,'currentIsRefund']])
Z([3,'ticket-info'])
Z([[6],[[7],[3,'currentItem']],[3,'seatPositionInfo']])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'hasAreaRemark']],[[6],[[7],[3,'currentItem']],[3,'areaRemark']]])
Z([[2,'&&'],[[2,'||'],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannel']],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannelLogo']]],[[2,'||'],[[6],[[7],[3,'currentItem']],[3,'admissionChannel']],[[6],[[7],[3,'currentItem']],[3,'admissionChannelLogo']]]])
Z([[2,'&&'],[[6],[[7],[3,'currentItem']],[3,'hasAdmissionChannelLogo']],[[6],[[7],[3,'currentItem']],[3,'admissionChannelLogo']]])
Z([[6],[[7],[3,'currentItem']],[3,'remark']])
})(__WXML_GLOBAL__.ops_cached.$gwx14_XC_103_1);return __WXML_GLOBAL__.ops_cached.$gwx14_XC_103_1
}
__WXML_GLOBAL__.ops_set.$gwx14_XC_103=z;
__WXML_GLOBAL__.ops_init.$gwx14_XC_103=true;
var x=['./pages/showsubs/order/components/qr-list/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx14_XC_103_1()
var oV0=_v()
_(r,oV0)
if(_oz(z,0,e,s,gg)){oV0.wxVkey=1
var cW0=_n('view')
_rz(z,cW0,'class',1,e,s,gg)
var oX0=_v()
_(cW0,oX0)
if(_oz(z,2,e,s,gg)){oX0.wxVkey=1
}
var lY0=_v()
_(cW0,lY0)
if(_oz(z,3,e,s,gg)){lY0.wxVkey=1
var t10=_v()
_(lY0,t10)
if(_oz(z,4,e,s,gg)){t10.wxVkey=1
}
var e20=_v()
_(lY0,e20)
if(_oz(z,5,e,s,gg)){e20.wxVkey=1
}
t10.wxXCkey=1
e20.wxXCkey=1
}
var aZ0=_v()
_(cW0,aZ0)
if(_oz(z,6,e,s,gg)){aZ0.wxVkey=1
var f70=_mz(z,'view',['bind:touchmove',7,'class',1],[],e,s,gg)
var c80=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var h90=_v()
_(c80,h90)
if(_oz(z,11,e,s,gg)){h90.wxVkey=1
}
h90.wxXCkey=1
_(f70,c80)
var o00=_n('view')
_rz(z,o00,'class',12,e,s,gg)
var cAAB=_v()
_(o00,cAAB)
if(_oz(z,13,e,s,gg)){cAAB.wxVkey=1
var lCAB=_mz(z,'qr-img',['bind:refreshCodeTime',14,'isPartRefund',1,'qrObj',2],[],e,s,gg)
_(cAAB,lCAB)
}
var oBAB=_v()
_(o00,oBAB)
if(_oz(z,17,e,s,gg)){oBAB.wxVkey=1
}
cAAB.wxXCkey=1
cAAB.wxXCkey=3
oBAB.wxXCkey=1
_(f70,o00)
var aDAB=_mz(z,'view',['bindtap',18,'class',1],[],e,s,gg)
var tEAB=_v()
_(aDAB,tEAB)
if(_oz(z,20,e,s,gg)){tEAB.wxVkey=1
}
tEAB.wxXCkey=1
_(f70,aDAB)
_(aZ0,f70)
var b30=_v()
_(aZ0,b30)
if(_oz(z,21,e,s,gg)){b30.wxVkey=1
}
var o40=_v()
_(aZ0,o40)
if(_oz(z,22,e,s,gg)){o40.wxVkey=1
}
var eFAB=_n('view')
_rz(z,eFAB,'class',23,e,s,gg)
var bGAB=_v()
_(eFAB,bGAB)
if(_oz(z,24,e,s,gg)){bGAB.wxVkey=1
}
var oHAB=_v()
_(eFAB,oHAB)
if(_oz(z,25,e,s,gg)){oHAB.wxVkey=1
}
bGAB.wxXCkey=1
oHAB.wxXCkey=1
_(aZ0,eFAB)
var x50=_v()
_(aZ0,x50)
if(_oz(z,26,e,s,gg)){x50.wxVkey=1
var xIAB=_v()
_(x50,xIAB)
if(_oz(z,27,e,s,gg)){xIAB.wxVkey=1
}
xIAB.wxXCkey=1
}
var o60=_v()
_(aZ0,o60)
if(_oz(z,28,e,s,gg)){o60.wxVkey=1
}
b30.wxXCkey=1
o40.wxXCkey=1
x50.wxXCkey=1
o60.wxXCkey=1
}
oX0.wxXCkey=1
lY0.wxXCkey=1
aZ0.wxXCkey=1
aZ0.wxXCkey=3
_(oV0,cW0)
}
oV0.wxXCkey=1
oV0.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx14_XC_103";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx14_XC_103();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/showsubs/order/components/qr-list/index.wxml'] = [$gwx14_XC_103, './pages/showsubs/order/components/qr-list/index.wxml'];else __wxAppCode__['pages/showsubs/order/components/qr-list/index.wxml'] = $gwx14_XC_103( './pages/showsubs/order/components/qr-list/index.wxml' );
	;__wxRoute = "pages/showsubs/order/components/qr-list/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/showsubs/order/components/qr-list/index.js";define("pages/showsubs/order/components/qr-list/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";Component({properties:{list:{type:Array,value:[],observer:function(t){this.checkBounding()}},fetchTicketType:{type:Number,value:null,observer:function(t){}},isPartRefund:{type:Boolean,value:!1}},observers:{"currentItem, fetchTicketType":function(t,e){if(e&&5===e&&t){var n="";t.send&&(n="https://obj.pipi.cn/festatic/common/image/fb88a02780e98056b95b4b0687bb8777.png"),t.sending&&(n="https://obj.pipi.cn/festatic/common/image/a23813c5e4bfa25e6e056fddc3407ae5.png"),this.setData({showSendIcon:n})}},currentItem:function(t){this.triggerEvent("handleQrItem",t)}},data:{currentIndex:0,hasPre:!1,hasNext:!1,currentItem:null,showSendIcon:""},methods:{checkBounding:function(t){var e=this.data.list.length,n=t||0,a=!1,i=!1;e>1&&n>0&&(a=!0),e>1&&n<e-1&&(i=!0),this.setData({hasPre:a,hasNext:i,currentItem:this.data.list[n]})},handleLeft:function(){if(this.data.hasPre){var t=this.data.currentIndex-1;this.setData({currentIndex:t}),this.checkBounding(t)}},handleRight:function(){if(this.data.hasNext){var t=this.data.currentIndex+1;this.setData({currentIndex:t}),this.checkBounding(t)}},handleMove:function(t){},handleTap:function(){this.triggerEvent("refreshOrder")}}})}();
},{isPage:false,isComponent:true,currentFile:'pages/showsubs/order/components/qr-list/index.js'});require("pages/showsubs/order/components/qr-list/index.js");