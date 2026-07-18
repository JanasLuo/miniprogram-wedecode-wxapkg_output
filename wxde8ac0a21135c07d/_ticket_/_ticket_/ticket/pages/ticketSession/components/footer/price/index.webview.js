$gwx78_XC_129=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx78_XC_129 || [];
function gz$gwx78_XC_129_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx78_XC_129_1)return __WXML_GLOBAL__.ops_cached.$gwx78_XC_129_1
__WXML_GLOBAL__.ops_cached.$gwx78_XC_129_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!'],[[2,'&&'],[[7],[3,'isCareFont']],[[7],[3,'isFreeTicket']]]])
Z([[2,'?:'],[[7],[3,'isCareFont']],[1,'careful'],[1,'normal']])
Z([[7],[3,'isFreeTicket']])
Z([3,'free'])
Z([3,'免费'])
Z([3,'charge'])
Z([3,'desc'])
Z([3,'总价 ¥'])
Z([3,'price'])
Z([a,[[2,'||'],[[7],[3,'price']],[1,0]]])
Z([[2,'&&'],[[7],[3,'totalDiscount']],[[2,'>'],[[7],[3,'totalDiscount']],[1,0]]])
Z([3,'discount'])
Z([a,[3,'已优惠¥'],[[7],[3,'totalDiscount']]])
})(__WXML_GLOBAL__.ops_cached.$gwx78_XC_129_1);return __WXML_GLOBAL__.ops_cached.$gwx78_XC_129_1
}
__WXML_GLOBAL__.ops_set.$gwx78_XC_129=z;
__WXML_GLOBAL__.ops_init.$gwx78_XC_129=true;
var x=['./ticket/pages/ticketSession/components/footer/price/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx78_XC_129_1()
var bQRC=_v()
_(r,bQRC)
if(_oz(z,0,e,s,gg)){bQRC.wxVkey=1
var oRRC=_n('view')
_rz(z,oRRC,'class',1,e,s,gg)
var xSRC=_v()
_(oRRC,xSRC)
if(_oz(z,2,e,s,gg)){xSRC.wxVkey=1
var oTRC=_n('text')
_rz(z,oTRC,'class',3,e,s,gg)
var fURC=_oz(z,4,e,s,gg)
_(oTRC,fURC)
_(xSRC,oTRC)
}
else{xSRC.wxVkey=2
var cVRC=_n('text')
_rz(z,cVRC,'class',5,e,s,gg)
var oXRC=_n('text')
_rz(z,oXRC,'class',6,e,s,gg)
var cYRC=_oz(z,7,e,s,gg)
_(oXRC,cYRC)
_(cVRC,oXRC)
var oZRC=_n('text')
_rz(z,oZRC,'class',8,e,s,gg)
var l1RC=_oz(z,9,e,s,gg)
_(oZRC,l1RC)
_(cVRC,oZRC)
var hWRC=_v()
_(cVRC,hWRC)
if(_oz(z,10,e,s,gg)){hWRC.wxVkey=1
var a2RC=_n('text')
_rz(z,a2RC,'class',11,e,s,gg)
var t3RC=_oz(z,12,e,s,gg)
_(a2RC,t3RC)
_(hWRC,a2RC)
}
hWRC.wxXCkey=1
_(xSRC,cVRC)
}
xSRC.wxXCkey=1
_(bQRC,oRRC)
}
bQRC.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx78_XC_129";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx78_XC_129();	if (__vd_version_info__.delayedGwx) __wxAppCode__['ticket/pages/ticketSession/components/footer/price/index.wxml'] = [$gwx78_XC_129, './ticket/pages/ticketSession/components/footer/price/index.wxml'];else __wxAppCode__['ticket/pages/ticketSession/components/footer/price/index.wxml'] = $gwx78_XC_129( './ticket/pages/ticketSession/components/footer/price/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['ticket/pages/ticketSession/components/footer/price/index.wxss'] = setCssToHead([".",[1],"careful,.",[1],"normal{color:#f9504c;display:flex}\n.",[1],"normal .",[1],"free{font-size:",[0,36],"}\n.",[1],"normal .",[1],"charge .",[1],"desc{font-size:",[0,20],"}\n.",[1],"normal .",[1],"charge .",[1],"price{font-size:",[0,40],";font-weight:400}\n.",[1],"normal .",[1],"charge .",[1],"discount{background-image:linear-gradient(90deg,#ff8225,#ff4b10);border-radius:",[0,4]," ",[0,32]," ",[0,32]," ",[0,32],";color:#fff;display:table;font-size:",[0,20],";line-height:",[0,30],";padding:0 ",[0,11],"}\n.",[1],"careful .",[1],"free{font-size:",[0,40],"}\n.",[1],"careful .",[1],"charge .",[1],"desc{font-size:",[0,36],"}\n.",[1],"careful .",[1],"charge .",[1],"price{font-size:",[0,56],";font-weight:700}\n.",[1],"careful .",[1],"charge .",[1],"discount{background-image:linear-gradient(90deg,#ff8225,#ff4b10);border-radius:",[0,4]," ",[0,32]," ",[0,32]," ",[0,32],";color:#fff;display:table;font-size:",[0,36],";line-height:",[0,50],";padding:0 ",[0,11],"}\n",],undefined,{path:"./ticket/pages/ticketSession/components/footer/price/index.wxss"});
}