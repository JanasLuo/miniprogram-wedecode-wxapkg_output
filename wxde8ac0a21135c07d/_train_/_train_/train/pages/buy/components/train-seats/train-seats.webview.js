$gwx97_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx97_XC_30 || [];
function gz$gwx97_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[6],[[7],[3,'seatList']],[3,'length']])
Z([3,'train-seats-scroll-container'])
Z([[7],[3,'scrollLeft']])
Z([3,'true'])
Z([3,'train-seats-container'])
Z([3,'index'])
Z([3,'seat'])
Z([[7],[3,'seatList']])
Z(z[5])
Z([3,'clickSeat'])
Z([a,[3,'train-seats-item '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'selectedSeat']],[3,'seat_type_name']],[[6],[[7],[3,'seat']],[3,'seat_type_name']]],[1,'train-seats-item-select'],[1,'']],[3,' '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'seat']],[3,'seatBookable']]],[[2,'!'],[[6],[[7],[3,'seat']],[3,'canGrabTicket']]]],[1,'train-seats-disable'],[1,'']]])
Z([[2,'||'],[[6],[[7],[3,'seat']],[3,'seatBookable']],[[6],[[7],[3,'seat']],[3,'canGrabTicket']]])
Z([[7],[3,'index']])
Z([[7],[3,'seat']])
Z([[2,'==='],[[6],[[7],[3,'selectedSeat']],[3,'seat_type_name']],[[6],[[7],[3,'seat']],[3,'seat_type_name']]])
Z([3,'train-seats-item-selected-icon'])
Z([3,'https://p0.meituan.net/travelcube/79d20bc02c9dcf85234aca37cca03e18749.png@48w_48h_80q'])
Z([3,'train-seats-title'])
Z([3,'train-seats-name'])
Z([a,[[6],[[7],[3,'seat']],[3,'seat_type_name']]])
Z([[2,'&&'],[[6],[[7],[3,'seat']],[3,'isSupportStudent']],[[7],[3,'isStudent']]])
Z([3,'train-seats-student'])
Z([3,'学'])
Z([3,'train-seats-price'])
Z([a,[3,'¥'],[[2,'?:'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'seat']],[3,'isSupportStudent']],[[7],[3,'isStudent']]],[[6],[[7],[3,'seat']],[3,'studentPrice']]],[[6],[[7],[3,'seat']],[3,'studentPrice']],[[6],[[7],[3,'seat']],[3,'seat_price']]]])
Z([a,[3,'train-seats-yupiao '],[[2,'?:'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'seat']],[3,'seatBookable']]],[[6],[[7],[3,'seat']],[3,'canGrabTicket']]],[1,'train-seats-yupiao-grab'],[1,'']]])
Z([a,[[6],[[7],[3,'seat']],[3,'seatCountText']]])
})(__WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx97_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx97_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx97_XC_30=true;
var x=['./train/pages/buy/components/train-seats/train-seats.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx97_XC_30_1()
var oVQ=_v()
_(r,oVQ)
if(_oz(z,0,e,s,gg)){oVQ.wxVkey=1
var lWQ=_mz(z,'scroll-view',['class',1,'scrollLeft',1,'scrollX',2],[],e,s,gg)
var aXQ=_n('view')
_rz(z,aXQ,'class',4,e,s,gg)
var tYQ=_v()
_(aXQ,tYQ)
var eZQ=function(o2Q,b1Q,x3Q,gg){
var f5Q=_mz(z,'view',['bindtap',9,'class',1,'data-clickable',2,'data-index',3,'data-seat',4],[],o2Q,b1Q,gg)
var c6Q=_v()
_(f5Q,c6Q)
if(_oz(z,14,o2Q,b1Q,gg)){c6Q.wxVkey=1
var h7Q=_mz(z,'image',['class',15,'src',1],[],o2Q,b1Q,gg)
_(c6Q,h7Q)
}
var o8Q=_n('view')
_rz(z,o8Q,'class',17,o2Q,b1Q,gg)
var o0Q=_n('text')
_rz(z,o0Q,'class',18,o2Q,b1Q,gg)
var lAR=_oz(z,19,o2Q,b1Q,gg)
_(o0Q,lAR)
_(o8Q,o0Q)
var c9Q=_v()
_(o8Q,c9Q)
if(_oz(z,20,o2Q,b1Q,gg)){c9Q.wxVkey=1
var aBR=_n('view')
_rz(z,aBR,'class',21,o2Q,b1Q,gg)
var tCR=_oz(z,22,o2Q,b1Q,gg)
_(aBR,tCR)
_(c9Q,aBR)
}
c9Q.wxXCkey=1
_(f5Q,o8Q)
var eDR=_n('text')
_rz(z,eDR,'class',23,o2Q,b1Q,gg)
var bER=_oz(z,24,o2Q,b1Q,gg)
_(eDR,bER)
_(f5Q,eDR)
var oFR=_n('text')
_rz(z,oFR,'class',25,o2Q,b1Q,gg)
var xGR=_oz(z,26,o2Q,b1Q,gg)
_(oFR,xGR)
_(f5Q,oFR)
c6Q.wxXCkey=1
c6Q.wxXCkey=3
_(x3Q,f5Q)
return x3Q
}
tYQ.wxXCkey=4
_2z(z,7,eZQ,e,s,gg,tYQ,'seat','index','index')
_(lWQ,aXQ)
_(oVQ,lWQ)
}
oVQ.wxXCkey=1
oVQ.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx97_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx97_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['train/pages/buy/components/train-seats/train-seats.wxml'] = [$gwx97_XC_30, './train/pages/buy/components/train-seats/train-seats.wxml'];else __wxAppCode__['train/pages/buy/components/train-seats/train-seats.wxml'] = $gwx97_XC_30( './train/pages/buy/components/train-seats/train-seats.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['train/pages/buy/components/train-seats/train-seats.wxss'] = setCssToHead([".",[1],"train-seats-scroll-container{margin:",[0,20]," 0}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container{display:flex}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-item{background-color:#fff;display:flex;flex:1;flex-direction:column;height:",[0,140],";justify-content:center;min-width:calc(100%/4.5);position:relative}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-item:not(:last-child){margin-right:",[0,1],"}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-item-select{border:",[0,1]," solid #ffc300;box-sizing:border-box}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-item-selected-icon{height:",[0,32],";position:absolute;right:0;top:0;width:",[0,32],"}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-name{color:#333;font-size:",[0,28],";text-align:center}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-title{align-items:center;display:flex;flex-direction:row;justify-content:center}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-student{align-items:center;border:",[0,1]," solid #ccc;border-radius:",[0,6],";color:#666;display:flex;flex-direction:row;font-size:",[0,20],";height:",[0,28],";justify-content:center;margin-left:",[0,4],";width:",[0,28],"}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-price{color:#f24e4c;font-size:",[0,24],";margin:",[0,3]," 0;text-align:center}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-yupiao{color:#333;font-size:",[0,24],";text-align:center}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-yupiao-grab{color:#f24e4c}\n.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-disable .",[1],"train-seats-name,.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-disable .",[1],"train-seats-price,.",[1],"train-seats-scroll-container .",[1],"train-seats-container .",[1],"train-seats-disable .",[1],"train-seats-yupiao{color:#ccc}\n",],undefined,{path:"./train/pages/buy/components/train-seats/train-seats.wxss"});
}