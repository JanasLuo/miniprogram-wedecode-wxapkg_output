$gwx97_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_27 || [];
function gz$gwx97_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passengerItem'])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,1]],[1,2],[1,1]])
Z([3,'index'])
Z([a,[3,'seat-list '],[[2,'?:'],[[2,'>'],[[7],[3,'passengerItem']],[1,0]],[1,'seat-list-2'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,1]],[[2,'==='],[[7],[3,'passengerItem']],[1,0]]],[1,'seat-list-1'],[1,'']]])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[1,4]],[1,3],[1,2]])
Z(z[2])
Z([3,'selectSeatRowLineHandler'])
Z([3,'img'])
Z([[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[7],[3,'index']]])
Z([[2,'+'],[[7],[3,'passengerItem']],[1,1]])
Z([3,'seat-image'])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageUrl']],[[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]])
Z([[2,'?:'],[[2,'<'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[1,4]],[1,1],[1,2]])
Z(z[2])
Z(z[6])
Z(z[7])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]]])
Z(z[10])
Z(z[11])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageUrl']],[[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_27=true;
var x=['./train/pages/buy/components/select-seat/select-seat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_27_1()
var x3C=_v()
_(r,x3C)
var o4C=function(c6C,f5C,h7C,gg){
var c9C=_n('view')
_rz(z,c9C,'class',3,c6C,f5C,gg)
var o0C=_v()
_(c9C,o0C)
var lAD=function(tCD,aBD,eDD,gg){
var oFD=_mz(z,'view',['bindtap',6,'class',1,'data-index',2,'data-line',3,'data-row',4],[],tCD,aBD,gg)
var xGD=_mz(z,'image',['class',11,'src',1],[],tCD,aBD,gg)
_(oFD,xGD)
_(eDD,oFD)
return eDD
}
o0C.wxXCkey=4
_2z(z,4,lAD,c6C,f5C,gg,o0C,'item','index','index')
var oHD=_v()
_(c9C,oHD)
var fID=function(hKD,cJD,oLD,gg){
var oND=_mz(z,'view',['bindtap',15,'class',1,'data-index',2,'data-line',3,'data-row',4],[],hKD,cJD,gg)
var lOD=_mz(z,'image',['class',20,'src',1],[],hKD,cJD,gg)
_(oND,lOD)
_(oLD,oND)
return oLD
}
oHD.wxXCkey=4
_2z(z,13,fID,c6C,f5C,gg,oHD,'item','index','index')
_(h7C,c9C)
return h7C
}
x3C.wxXCkey=4
_2z(z,1,o4C,e,s,gg,x3C,'passengerItem','index','index')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxml'] = [$gwx97_XC_27, './train/pages/buy/components/select-seat/select-seat.wxml'];else __wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxml'] = $gwx97_XC_27( './train/pages/buy/components/select-seat/select-seat.wxml' );
	;__wxRoute = "train/pages/buy/components/select-seat/select-seat";__wxRouteBegin = true;__wxAppCurrentFile__="train/pages/buy/components/select-seat/select-seat.js";define("train/pages/buy/components/select-seat/select-seat.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({behaviors:[],properties:{selectSeatArr:{type:Array,value:[]},passenger:{type:Object,value:{}},seatIndex:{type:Object,value:{}},selectSeat:{type:Object,value:{}}},methods:{selectSeatRowLineHandler:function(e){this.triggerEvent("selectSeatRow",e)}}});
},{isPage:false,isComponent:true,currentFile:'train/pages/buy/components/select-seat/select-seat.js'});require("train/pages/buy/components/select-seat/select-seat.js");