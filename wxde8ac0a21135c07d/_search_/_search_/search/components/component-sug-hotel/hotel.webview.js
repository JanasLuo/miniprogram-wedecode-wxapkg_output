$gwx80_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_10 || [];
function gz$gwx80_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card-container'])
Z([3,'selectCity'])
Z([3,'city-container'])
Z([3,'city-text-wrapper'])
Z([3,'city-destination-prefix'])
Z([3,'目的地'])
Z([[6],[[7],[3,'cityInfo']],[3,'name']])
Z([3,'city-destination'])
Z([a,[[6],[[7],[3,'cityInfo']],[3,'name']]])
Z([3,'basic-placeholder'])
Z([3,'请选择'])
Z([3,'right-arrow-icon'])
Z([3,'https://p0.meituan.net/travelcube/cf4e056ea228a7fe014daeac43f9915e711.png'])
Z([3,'selectDate'])
Z([3,'date-container'])
Z([3,'date-wrapper'])
Z([3,'date-title'])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'checkInTime']],[3,'customTip']],[[6],[[7],[3,'checkInTime']],[3,'weekTip']]],[1,''],[[6],[[7],[3,'checkInTime']],[3,'customTip']]],[3,'入住']])
Z([3,'date-content'])
Z([3,'date-text'])
Z([a,[[6],[[7],[3,'checkInTime']],[3,'day']]])
Z([3,'date-suffix'])
Z([a,[[6],[[7],[3,'checkInTime']],[3,'weekTip']]])
Z(z[15])
Z(z[16])
Z([a,[[2,'?:'],[[2,'==='],[[6],[[7],[3,'checkOutTime']],[3,'customTip']],[[6],[[7],[3,'checkOutTime']],[3,'weekTip']]],[1,''],[[6],[[7],[3,'checkOutTime']],[3,'customTip']]],[3,'离店']])
Z(z[18])
Z(z[19])
Z([a,[[6],[[7],[3,'checkOutTime']],[3,'day']]])
Z(z[21])
Z([a,[[6],[[7],[3,'checkOutTime']],[3,'weekTip']]])
Z([3,'date-difference-wrapper'])
Z([3,'date-difference-text'])
Z([a,[3,'共 '],[[7],[3,'stayNights']],[3,' 晚']])
Z(z[11])
Z(z[12])
Z([3,'selectKeyword'])
Z([3,'keyword-container'])
Z([[6],[[7],[3,'searchKeyword']],[3,'keyword']])
Z([3,'keyword-text-wrapper'])
Z([3,'keyword-text'])
Z([a,[[6],[[7],[3,'searchKeyword']],[3,'keyword']]])
Z(z[39])
Z(z[40])
Z([3,'我的附近'])
Z([3,'keyword-text-placeholder'])
Z([3,'搜索酒店/地名/关键词'])
Z([3,'icon-container'])
Z(z[38])
Z([3,'onCloseTap'])
Z([3,'close-icon'])
Z(z[11])
Z(z[12])
Z([3,'searchConfirm'])
Z([3,'confirm-container'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'confirm-text'])
Z([3,'查找酒店'])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_10=true;
var x=['./search/components/component-sug-hotel/hotel.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_10_1()
var o8M=_n('view')
_rz(z,o8M,'class',0,e,s,gg)
var f9M=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var c0M=_n('view')
_rz(z,c0M,'class',3,e,s,gg)
var oBN=_n('text')
_rz(z,oBN,'class',4,e,s,gg)
var cCN=_oz(z,5,e,s,gg)
_(oBN,cCN)
_(c0M,oBN)
var hAN=_v()
_(c0M,hAN)
if(_oz(z,6,e,s,gg)){hAN.wxVkey=1
var oDN=_n('text')
_rz(z,oDN,'class',7,e,s,gg)
var lEN=_oz(z,8,e,s,gg)
_(oDN,lEN)
_(hAN,oDN)
}
else{hAN.wxVkey=2
var aFN=_n('view')
_rz(z,aFN,'class',9,e,s,gg)
var tGN=_n('text')
var eHN=_oz(z,10,e,s,gg)
_(tGN,eHN)
_(aFN,tGN)
_(hAN,aFN)
}
hAN.wxXCkey=1
_(f9M,c0M)
var bIN=_mz(z,'image',['class',11,'src',1],[],e,s,gg)
_(f9M,bIN)
_(o8M,f9M)
var oJN=_mz(z,'view',['bindtap',13,'class',1],[],e,s,gg)
var xKN=_n('view')
_rz(z,xKN,'class',15,e,s,gg)
var oLN=_n('view')
_rz(z,oLN,'class',16,e,s,gg)
var fMN=_oz(z,17,e,s,gg)
_(oLN,fMN)
_(xKN,oLN)
var cNN=_n('view')
_rz(z,cNN,'class',18,e,s,gg)
var hON=_n('text')
_rz(z,hON,'class',19,e,s,gg)
var oPN=_oz(z,20,e,s,gg)
_(hON,oPN)
_(cNN,hON)
var cQN=_n('text')
_rz(z,cQN,'class',21,e,s,gg)
var oRN=_oz(z,22,e,s,gg)
_(cQN,oRN)
_(cNN,cQN)
_(xKN,cNN)
_(oJN,xKN)
var lSN=_n('view')
_rz(z,lSN,'class',23,e,s,gg)
var aTN=_n('view')
_rz(z,aTN,'class',24,e,s,gg)
var tUN=_oz(z,25,e,s,gg)
_(aTN,tUN)
_(lSN,aTN)
var eVN=_n('view')
_rz(z,eVN,'class',26,e,s,gg)
var bWN=_n('text')
_rz(z,bWN,'class',27,e,s,gg)
var oXN=_oz(z,28,e,s,gg)
_(bWN,oXN)
_(eVN,bWN)
var xYN=_n('text')
_rz(z,xYN,'class',29,e,s,gg)
var oZN=_oz(z,30,e,s,gg)
_(xYN,oZN)
_(eVN,xYN)
_(lSN,eVN)
_(oJN,lSN)
var f1N=_n('view')
_rz(z,f1N,'class',31,e,s,gg)
var c2N=_n('text')
_rz(z,c2N,'class',32,e,s,gg)
var h3N=_oz(z,33,e,s,gg)
_(c2N,h3N)
_(f1N,c2N)
var o4N=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(f1N,o4N)
_(oJN,f1N)
_(o8M,oJN)
var c5N=_mz(z,'view',['bindtap',36,'class',1],[],e,s,gg)
var o6N=_v()
_(c5N,o6N)
if(_oz(z,38,e,s,gg)){o6N.wxVkey=1
var l7N=_n('view')
_rz(z,l7N,'class',39,e,s,gg)
var a8N=_n('text')
_rz(z,a8N,'class',40,e,s,gg)
var t9N=_oz(z,41,e,s,gg)
_(a8N,t9N)
_(l7N,a8N)
_(o6N,l7N)
}
else{o6N.wxVkey=2
var e0N=_n('view')
_rz(z,e0N,'class',42,e,s,gg)
var bAO=_n('text')
_rz(z,bAO,'class',43,e,s,gg)
var oBO=_oz(z,44,e,s,gg)
_(bAO,oBO)
_(e0N,bAO)
var xCO=_n('text')
_rz(z,xCO,'class',45,e,s,gg)
var oDO=_oz(z,46,e,s,gg)
_(xCO,oDO)
_(e0N,xCO)
_(o6N,e0N)
}
var fEO=_n('view')
_rz(z,fEO,'class',47,e,s,gg)
var cFO=_v()
_(fEO,cFO)
if(_oz(z,48,e,s,gg)){cFO.wxVkey=1
var hGO=_mz(z,'view',['catchtap',49,'class',1],[],e,s,gg)
_(cFO,hGO)
}
var oHO=_mz(z,'image',['class',51,'src',1],[],e,s,gg)
_(fEO,oHO)
cFO.wxXCkey=1
_(c5N,fEO)
o6N.wxXCkey=1
_(o8M,c5N)
var cIO=_mz(z,'view',['bindtap',53,'class',1,'data-index',2,'data-item',3],[],e,s,gg)
var oJO=_n('text')
_rz(z,oJO,'class',57,e,s,gg)
var lKO=_oz(z,58,e,s,gg)
_(oJO,lKO)
_(cIO,oJO)
_(o8M,cIO)
_(r,o8M)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-sug-hotel/hotel.wxml'] = [$gwx80_XC_10, './search/components/component-sug-hotel/hotel.wxml'];else __wxAppCode__['search/components/component-sug-hotel/hotel.wxml'] = $gwx80_XC_10( './search/components/component-sug-hotel/hotel.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['search/components/component-sug-hotel/hotel.wxss'] = setCssToHead([".",[1],"card-container{align-items:center;border:",[0,2]," solid #eee;border-radius:",[0,14],";display:flex;flex-direction:column;width:100%}\n.",[1],"city-container{align-items:center;border-bottom:",[0,1]," solid #eee;display:flex;height:",[0,96],";justify-content:space-between;width:",[0,627],"}\n.",[1],"city-text-wrapper{align-items:center;color:#333;display:inline-flex;font-family:PingFangSC-Regular;font-size:",[0,28],";line-height:",[0,30],"}\n.",[1],"city-destination,.",[1],"city-destination-prefix{display:inline-block}\n.",[1],"city-destination{font-weight:600;margin-left:",[0,33],"}\n.",[1],"right-arrow-icon{height:",[0,28],";width:",[0,28],"}\n.",[1],"date-container{border-bottom:",[0,1]," solid #eee;display:flex;height:",[0,130],";justify-content:space-between;width:",[0,627],"}\n.",[1],"date-wrapper{align-items:flex-start;color:#333;display:inline-flex;flex-direction:column;height:100%;justify-content:center;width:33%}\n.",[1],"date-wrapper .",[1],"date-title{font-family:PingFangSC-Regular;font-size:",[0,22],";line-height:",[0,36],"}\n.",[1],"date-content .",[1],"date-text{font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:600;line-height:",[0,42],"}\n.",[1],"date-content .",[1],"date-suffix{font-family:PingFangSC-Regular;font-size:",[0,22],";line-height:",[0,42],";margin-left:",[0,12],"}\n.",[1],"date-difference-wrapper{align-items:center;display:inline-flex;height:100%;justify-content:flex-end;width:33%}\n.",[1],"date-difference-text{font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:600}\n.",[1],"keyword-container{align-items:center;border-bottom:",[0,1]," solid #eee;display:flex;height:",[0,96],";justify-content:space-between;width:",[0,627],"}\n.",[1],"keyword-text-wrapper{align-items:center;display:inline-flex;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:600;line-height:",[0,30],"}\n.",[1],"keyword-text-wrapper .",[1],"keyword-text{color:#333}\n.",[1],"keyword-text-wrapper .",[1],"keyword-text-placeholder{color:#ccc;font-weight:500;margin-left:",[0,27],"}\n.",[1],"icon-container{align-items:center;display:inline-flex}\n.",[1],"close-icon{background-image:url(https://p1.meituan.net/travelcube/446aab86ef239389dcee8d65ec20b6b8684.png);background-position:50%;background-repeat:no-repeat;background-size:contain;display:inline-block;height:",[0,40],";margin-right:",[0,50],";width:",[0,40],"}\n.",[1],"confirm-container{align-items:center;background-image:linear-gradient(135deg,#f7d246,#f5c041);border-radius:",[0,14],";display:flex;height:",[0,90],";justify-content:center;margin-bottom:",[0,26],";margin-top:",[0,20],";width:",[0,627],"}\n.",[1],"confirm-text{color:#333;display:inline-block;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600;line-height:",[0,30],"}\n.",[1],"basic-placeholder{color:#999;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;line-height:",[0,30],";margin-left:",[0,30],"}\n",],undefined,{path:"./search/components/component-sug-hotel/hotel.wxss"});
}