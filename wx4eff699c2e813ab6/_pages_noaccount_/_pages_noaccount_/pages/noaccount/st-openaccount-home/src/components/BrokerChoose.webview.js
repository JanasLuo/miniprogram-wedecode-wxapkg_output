$gwx3_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx3_XC_3 || [];
function gz$gwx3_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__e'])
Z([3,'broker-choose _div data-v-0d5384b4'])
Z([[4],[[5],[[4],[[5],[[5],[1,'tap']],[[4],[[5],[[4],[[5],[[5],[1,'clickEvent']],[[4],[[5],[1,'$event']]]]]]]]]]])
Z([[4],[[5],[[5],[[5],[[5],[1,'broker-logo']],[1,'_div']],[1,'data-v-0d5384b4']],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'stockBridge']],[3,'ENV']],[1,'mp']],[1,'mp-broker-logo'],[1,'']]]])
Z([3,'broker-logo-icon _img data-v-0d5384b4'])
Z([[2,'+'],[[2,'+'],[1,'https://st.gtimg.com/image/mp-broker/trade/broker-logo/'],[[7],[3,'curBrokerCode']]],[1,'.svg']])
Z([3,'broker-name _span data-v-0d5384b4'])
Z([a,[[2,'+'],[[6],[[7],[3,'curBrokerItem']],[3,'name']],[1,'']]])
Z([[6],[[7],[3,'curBrokerItem']],[3,'maintain']])
Z([3,'state-maintain _span data-v-0d5384b4'])
Z([3,'(维护中)'])
Z([3,'line _div data-v-0d5384b4'])
Z([3,'broker-desc _p data-v-0d5384b4'])
Z([a,[[2,'+'],[[2,'+'],[1,''],[[6],[[7],[3,'curBrokerItem']],[3,'desc']]],[1,'']]])
Z([3,'broker-choose-right _div data-v-0d5384b4'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'curBrokerItem']],[3,'disableSwitch']]],[[2,'>'],[[6],[[7],[3,'applyBrokerList']],[3,'length']],[1,1]]])
Z([[4],[[5],[[5],[[5],[[5],[[5],[1,'arrow-pic']],[1,'_div']],[1,'data-v-0d5384b4']],[[2,'?:'],[[6],[[7],[3,'showStatus']],[3,'actionSheet']],[1,'up'],[1,'']]],[[2,'?:'],[[7],[3,'isLite']],[1,'arrow-pic-lite'],[1,'']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx3_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx3_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx3_XC_3=true;
var x=['./pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx3_XC_3_1()
var h9=_mz(z,'view',['bindtap',0,'class',1,'data-event-opts',1],[],e,s,gg)
var o0=_n('view')
_rz(z,o0,'class',3,e,s,gg)
var cAB=_mz(z,'image',['alt',-1,'class',4,'src',1],[],e,s,gg)
_(o0,cAB)
_(h9,o0)
var oBB=_n('label')
_rz(z,oBB,'class',6,e,s,gg)
var aDB=_oz(z,7,e,s,gg)
_(oBB,aDB)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,8,e,s,gg)){lCB.wxVkey=1
var tEB=_n('label')
_rz(z,tEB,'class',9,e,s,gg)
var eFB=_oz(z,10,e,s,gg)
_(tEB,eFB)
_(lCB,tEB)
}
lCB.wxXCkey=1
_(h9,oBB)
var bGB=_n('view')
_rz(z,bGB,'class',11,e,s,gg)
_(h9,bGB)
var oHB=_n('view')
_rz(z,oHB,'class',12,e,s,gg)
var xIB=_oz(z,13,e,s,gg)
_(oHB,xIB)
_(h9,oHB)
var oJB=_n('view')
_rz(z,oJB,'class',14,e,s,gg)
var fKB=_v()
_(oJB,fKB)
if(_oz(z,15,e,s,gg)){fKB.wxVkey=1
var cLB=_n('view')
_rz(z,cLB,'class',16,e,s,gg)
_(fKB,cLB)
}
fKB.wxXCkey=1
_(h9,oJB)
_(r,h9)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx3_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx3_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'] = [$gwx3_XC_3, './pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'];else __wxAppCode__['pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml'] = $gwx3_XC_3( './pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxss'] = setCssToHead([".",[1],"broker-choose.",[1],"data-v-0d5384b4{align-items:center;display:flex;flex-direction:row;justify-content:center;padding:2.933vmin 4vw}\n.",[1],"broker-choose .",[1],"broker-name.",[1],"data-v-0d5384b4{color:#262e40;font-size:4vmin;font-weight:700}\n[data-theme\x3ddark] .",[1],"broker-choose .",[1],"broker-name.",[1],"data-v-0d5384b4{color:#f0f1f5}\n.",[1],"broker-choose .",[1],"broker-name .",[1],"state-maintain.",[1],"data-v-0d5384b4{color:#606980;font-weight:400}\n.",[1],"broker-choose .",[1],"broker-logo.",[1],"data-v-0d5384b4{display:inline-block;margin:.533vmin 1.333vmin 0 0;vertical-align:top}\n.",[1],"broker-choose .",[1],"broker-logo.",[1],"mp-broker-logo.",[1],"data-v-0d5384b4{height:4.267vmin}\n.",[1],"broker-choose .",[1],"broker-logo.",[1],"mp-broker-logo.",[1],"data-v-0d5384b4 .",[1],"broker-logo-icon{margin-bottom:10.667vmin}\n.",[1],"broker-choose .",[1],"broker-logo .",[1],"broker-logo-icon.",[1],"data-v-0d5384b4{background-size:100%;display:inline-block;height:4.533vmin;width:4.533vmin}\n.",[1],"broker-choose .",[1],"line.",[1],"data-v-0d5384b4{background:#dcdfe6;height:3.867vmin;margin:1.333vmin 1.067vmin .8vmin;width:.133vmin}\n[data-theme\x3ddark] .",[1],"broker-choose .",[1],"line.",[1],"data-v-0d5384b4{background-color:#262e40}\n.",[1],"broker-choose .",[1],"broker-desc.",[1],"data-v-0d5384b4{color:#606980;flex:1;font-size:3.2vmin;margin-top:.533vmin}\n.",[1],"broker-choose .",[1],"arrow-pic.",[1],"data-v-0d5384b4{background:url(https://st.gtimg.com/design/ec74fc41b00d68a2cef9da90b7df7dcd.png) no-repeat;background-size:100% 100%;height:4.267vmin;width:4.267vmin}\n[data-theme\x3ddark] .",[1],"broker-choose .",[1],"arrow-pic.",[1],"data-v-0d5384b4{background:url(https://st.gtimg.com/design/26f905b1f7010b97aa0688555d823ee6.png) no-repeat;background-size:100% 100%}\n.",[1],"broker-choose .",[1],"arrow-pic.",[1],"up.",[1],"data-v-0d5384b4{transform:rotate(180deg)}\n.",[1],"broker-choose .",[1],"arrow-pic.",[1],"arrow-pic-lite.",[1],"data-v-0d5384b4{background:url(https://st.gtimg.com/design/bad9d8c293d38784f6668daf699be19a.png) no-repeat;background-size:100% 100%;height:3.2vmin;width:3.2vmin}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxss:1:1311)",{path:"./pages/noaccount/st-openaccount-home/src/components/BrokerChoose.wxss"});
}