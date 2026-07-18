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
Z([3,'select-seat'])
Z([3,'seat-content'])
Z([3,'seat-text'])
Z([3,'已选座位'])
Z([3,'seat-number'])
Z([a,[[6],[[7],[3,'selectSeatArr']],[3,'length']]])
Z([3,'/'])
Z([a,[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']]])
Z([3,'个'])
Z([3,'passengerItem'])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,1]],[1,2],[1,1]])
Z([3,'index'])
Z([a,[3,'seat-list '],[[2,'?:'],[[2,'>'],[[7],[3,'passengerItem']],[1,0]],[1,'seat-list-2'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'>'],[[6],[[6],[[7],[3,'passenger']],[3,'selectedPassengers']],[3,'length']],[1,1]],[[2,'==='],[[7],[3,'passengerItem']],[1,0]]],[1,'seat-list-1'],[1,'']]])
Z([3,'seat-window seat-window-top'])
Z([3,'窗'])
Z([[2,'?:'],[[2,'>'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[1,4]],[1,3],[1,2]])
Z(z[11])
Z([3,'selectSeatRowLineHandler'])
Z([3,'img'])
Z([[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[7],[3,'index']]])
Z([[2,'+'],[[7],[3,'passengerItem']],[1,1]])
Z([3,'seat-image'])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageUrl']],[[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageType']],[[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]],[1,'2']],[1,'text-no-optional'],[1,'']],z[12][3],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageType']],[[2,'+'],[[7],[3,'index']],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]],[1,'3']],[1,'text-select'],[1,'']]])
Z([a,[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[7],[3,'index']]]])
Z([3,'seat-window seat-leads'])
Z([3,'过道'])
Z([[2,'?:'],[[2,'<'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[1,4]],[1,1],[1,2]])
Z(z[11])
Z(z[17])
Z(z[18])
Z([[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]]])
Z(z[21])
Z(z[22])
Z([[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageUrl']],[[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageType']],[[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]],[1,'2']],[1,'text-no-optional'],[1,'']],z[12][3],[[2,'?:'],[[2,'==='],[[6],[[6],[[7],[3,'seatIndex']],[3,'seatImageType']],[[2,'+'],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]],[[2,'*'],[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[3,'length']],[[7],[3,'passengerItem']]]]],[1,'3']],[1,'text-select'],[1,'']]])
Z([a,[[6],[[6],[[7],[3,'seatIndex']],[3,'seat_number']],[[2,'+'],[[7],[3,'index']],[[6],[[7],[3,'seatIndex']],[3,'addIndex']]]]])
Z(z[13])
Z(z[14])
Z([3,'seat-tip'])
Z([a,[[6],[[7],[3,'selectSeat']],[3,'seatsChosenMsg']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_27=true;
var x=['./train/pages/buy/components/select-seat/select-seat.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_27_1()
var hAN=_n('view')
_rz(z,hAN,'class',0,e,s,gg)
var oBN=_n('view')
_rz(z,oBN,'class',1,e,s,gg)
var cCN=_n('view')
_rz(z,cCN,'class',2,e,s,gg)
var oDN=_oz(z,3,e,s,gg)
_(cCN,oDN)
var lEN=_n('text')
_rz(z,lEN,'class',4,e,s,gg)
var aFN=_oz(z,5,e,s,gg)
_(lEN,aFN)
_(cCN,lEN)
var tGN=_oz(z,6,e,s,gg)
_(cCN,tGN)
var eHN=_n('text')
var bIN=_oz(z,7,e,s,gg)
_(eHN,bIN)
_(cCN,eHN)
var oJN=_oz(z,8,e,s,gg)
_(cCN,oJN)
_(oBN,cCN)
var xKN=_v()
_(oBN,xKN)
var oLN=function(cNN,fMN,hON,gg){
var cQN=_n('view')
_rz(z,cQN,'class',12,cNN,fMN,gg)
var oRN=_n('view')
_rz(z,oRN,'class',13,cNN,fMN,gg)
var lSN=_n('view')
var aTN=_oz(z,14,cNN,fMN,gg)
_(lSN,aTN)
_(oRN,lSN)
_(cQN,oRN)
var tUN=_v()
_(cQN,tUN)
var eVN=function(oXN,bWN,xYN,gg){
var f1N=_mz(z,'view',['bindtap',17,'class',1,'data-index',2,'data-line',3,'data-row',4],[],oXN,bWN,gg)
var c2N=_mz(z,'image',['class',22,'src',1],[],oXN,bWN,gg)
_(f1N,c2N)
var h3N=_n('text')
_rz(z,h3N,'class',24,oXN,bWN,gg)
var o4N=_oz(z,25,oXN,bWN,gg)
_(h3N,o4N)
_(f1N,h3N)
_(xYN,f1N)
return xYN
}
tUN.wxXCkey=4
_2z(z,15,eVN,cNN,fMN,gg,tUN,'item','index','index')
var c5N=_n('view')
_rz(z,c5N,'class',26,cNN,fMN,gg)
var o6N=_n('view')
var l7N=_oz(z,27,cNN,fMN,gg)
_(o6N,l7N)
_(c5N,o6N)
_(cQN,c5N)
var a8N=_v()
_(cQN,a8N)
var t9N=function(bAO,e0N,oBO,gg){
var oDO=_mz(z,'view',['bindtap',30,'class',1,'data-index',2,'data-line',3,'data-row',4],[],bAO,e0N,gg)
var fEO=_mz(z,'image',['class',35,'src',1],[],bAO,e0N,gg)
_(oDO,fEO)
var cFO=_n('text')
_rz(z,cFO,'class',37,bAO,e0N,gg)
var hGO=_oz(z,38,bAO,e0N,gg)
_(cFO,hGO)
_(oDO,cFO)
_(oBO,oDO)
return oBO
}
a8N.wxXCkey=4
_2z(z,28,t9N,cNN,fMN,gg,a8N,'item','index','index')
var oHO=_n('view')
_rz(z,oHO,'class',39,cNN,fMN,gg)
var cIO=_n('view')
var oJO=_oz(z,40,cNN,fMN,gg)
_(cIO,oJO)
_(oHO,cIO)
_(cQN,oHO)
_(hON,cQN)
return hON
}
xKN.wxXCkey=4
_2z(z,10,oLN,e,s,gg,xKN,'passengerItem','index','index')
_(hAN,oBN)
var lKO=_n('view')
_rz(z,lKO,'class',41,e,s,gg)
var aLO=_oz(z,42,e,s,gg)
_(lKO,aLO)
_(hAN,lKO)
_(r,hAN)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_27";var main=e_[path].f
if (typeof global==="undefined")global={};global.f=$gdc(f_[path],"",1);
if(typeof(outerGlobal.__webview_engine_version__)!='undefined'&&outerGlobal.__webview_engine_version__+1e-6>=0.02+1e-6&&outerGlobal.__mergeData__)
{
env=outerGlobal.__mergeData__(env,dd);
}
try{
main(env,{},root,global);
_tsd(root)
if(typeof(outerGlobal.__webview_engine_version__)=='undefined'|| outerGlobal.__webview_engine_version__+1e-6<0.01+1e-6){return _ev(root);}
}catch(err){
console.log(err)
}
;g="";
return root;
}
}
}
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxml'] = [$gwx97_XC_27, './train/pages/buy/components/select-seat/select-seat.wxml'];else __wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxml'] = $gwx97_XC_27( './train/pages/buy/components/select-seat/select-seat.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/select-seat/select-seat.wxss'] = setCssToHead([".",[1],"select-seat{background:#fff;margin:",[0,20]," 0}\n.",[1],"select-seat .",[1],"seat-content{padding:",[0,30]," ",[0,24],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-text{color:#4d4d4d;font-size:",[0,30],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-text .",[1],"seat-number{color:#f24e4c;padding-left:",[0,20],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-window{align-items:center;background-image:linear-gradient(-180deg,hsla(0,0%,100%,.16),hsla(0,0%,91%,.16) 15%,hsla(0,0%,86%,.16) 84%,hsla(0,0%,100%,.16));border:1px solid;border-bottom:none;border-image:linear-gradient(hsla(0,0%,78%,0),hsla(0,0%,74%,.16) 35%,hsla(0,0%,63%,.16) 66%,hsla(0,0%,59%,0)) 1;border-top:none;color:#999;display:flex;font-size:",[0,28],";height:",[0,116],";justify-content:center;padding:0 ",[0,20],";width:",[0,26],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-window:not(:first-child){margin-left:",[0,26],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-leads{align-items:center;color:hsla(0,0%,60%,.49)}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list{display:flex;justify-content:center;margin-top:",[0,30],";position:relative}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img{align-items:center;display:flex;height:",[0,116],";line-height:",[0,116],";position:relative}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img .",[1],"seat-image{height:",[0,80],";margin-left:",[0,26],";width:",[0,60],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img wx-text{color:#c4c6c7;font-size:",[0,30],";left:",[0,47],";position:absolute;top:",[0,-10],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img .",[1],"text-no-optional{color:#e8e8e8}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list .",[1],"img .",[1],"text-select{color:#fff7e6}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-1 .",[1],"seat-window-top{align-items:stretch;height:",[0,224],";line-height:",[0,116],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-1 .",[1],"seat-leads{height:",[0,224],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-2{height:0;margin-top:0;position:relative}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-2 .",[1],"seat-window{background-image:none;border:none;border-image:none;padding:0 ",[0,20],";position:relative;top:",[0,-115],";width:",[0,30],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-2 .",[1],"img{top:",[0,-115],"}\n.",[1],"select-seat .",[1],"seat-content .",[1],"seat-list-2 .",[1],"seat-leads{visibility:hidden}\n.",[1],"select-seat .",[1],"seat-tip{background:#fff8dc;border-bottom:",[0,1]," solid #f2e6b6;border-top:",[0,1]," solid #f2e6b6;color:#cca381;font-size:",[0,26],";height:",[0,76],";line-height:",[0,76],";padding-left:",[0,24],";text-align:left}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./train/pages/buy/components/select-seat/select-seat.wxss:1:1235)",{path:"./train/pages/buy/components/select-seat/select-seat.wxss"});
}