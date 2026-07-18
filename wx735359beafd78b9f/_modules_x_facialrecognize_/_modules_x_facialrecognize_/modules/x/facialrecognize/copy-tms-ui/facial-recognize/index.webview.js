$gwx4_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx4_XC_1 || [];
function gz$gwx4_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'==='],[[7],[3,'mode']],[1,1]])
Z([3,'custom-class tms-facial-recognize'])
Z([3,'title'])
Z([3,'main-title'])
Z([3,'以下信息用于核实您的真实身份'])
Z([3,'sub-title'])
Z([3,'请输入本人的姓名和身份证号进行实名认证，认证通过后将不可修改'])
Z([3,'info-card'])
Z([3,'input-container'])
Z([3,'text'])
Z([3,'姓名：'])
Z([3,'getComplete'])
Z([3,'handleChangeName'])
Z([3,'input'])
Z([3,'25'])
Z([3,'请输入姓名'])
Z([3,'place-style'])
Z(z[9])
Z([[6],[[7],[3,'peopleInfo']],[3,'name']])
Z(z[8])
Z(z[9])
Z([3,'身份证号：'])
Z(z[11])
Z([3,'handleChangeIdcard'])
Z(z[13])
Z([3,'18'])
Z([3,'请输入身份证号'])
Z(z[16])
Z([3,'idcard'])
Z([[6],[[7],[3,'peopleInfo']],[3,'idcard']])
Z([3,'desc'])
Z([3,'目前只支持大陆二代身份证'])
Z([3,'callIdentify'])
Z([a,[3,'submit-btn '],[[2,'?:'],[[7],[3,'infoValid']],[1,''],[1,'disabled']]])
Z([a,[[2,'?:'],[[7],[3,'infoValid']],[1,'保存'],[1,'下一步']]])
Z(z[32])
Z([[7],[3,'popupData']])
Z([[7],[3,'popupShow']])
})(__WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx4_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx4_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx4_XC_1=true;
var x=['./modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx4_XC_1_1()
var b3=_v()
_(r,b3)
if(_oz(z,0,e,s,gg)){b3.wxVkey=1
var o4=_n('view')
_rz(z,o4,'class',1,e,s,gg)
var x5=_n('view')
_rz(z,x5,'class',2,e,s,gg)
var o6=_n('text')
_rz(z,o6,'class',3,e,s,gg)
var f7=_oz(z,4,e,s,gg)
_(o6,f7)
_(x5,o6)
var c8=_n('text')
_rz(z,c8,'class',5,e,s,gg)
var h9=_oz(z,6,e,s,gg)
_(c8,h9)
_(x5,c8)
_(o4,x5)
var o0=_n('view')
_rz(z,o0,'class',7,e,s,gg)
var cAB=_n('view')
_rz(z,cAB,'class',8,e,s,gg)
var oBB=_n('view')
_rz(z,oBB,'class',9,e,s,gg)
var lCB=_oz(z,10,e,s,gg)
_(oBB,lCB)
_(cAB,oBB)
var aDB=_mz(z,'input',['bindblur',11,'bindinput',1,'class',2,'maxlength',3,'placeholder',4,'placeholderClass',5,'type',6,'value',7],[],e,s,gg)
_(cAB,aDB)
_(o0,cAB)
var tEB=_n('view')
_rz(z,tEB,'class',19,e,s,gg)
var eFB=_n('view')
_rz(z,eFB,'class',20,e,s,gg)
var bGB=_oz(z,21,e,s,gg)
_(eFB,bGB)
_(tEB,eFB)
var oHB=_mz(z,'input',['bindblur',22,'bindinput',1,'class',2,'maxlength',3,'placeholder',4,'placeholderClass',5,'type',6,'value',7],[],e,s,gg)
_(tEB,oHB)
_(o0,tEB)
_(o4,o0)
var xIB=_n('view')
_rz(z,xIB,'class',30,e,s,gg)
var oJB=_oz(z,31,e,s,gg)
_(xIB,oJB)
_(o4,xIB)
var fKB=_mz(z,'view',['bind:tap',32,'class',1],[],e,s,gg)
var cLB=_oz(z,34,e,s,gg)
_(fKB,cLB)
_(o4,fKB)
_(b3,o4)
var hMB=_mz(z,'tms-dialog',['bind:on-confirm',35,'content',1,'show',2],[],e,s,gg)
_(b3,hMB)
}
b3.wxXCkey=1
b3.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx4_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx4_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml'] = [$gwx4_XC_1, './modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml'];else __wxAppCode__['modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml'] = $gwx4_XC_1( './modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxss'] = setCssToHead([".",[1],"tms-safe-area-top{padding-top:env(safe-area-inset-top)}\n.",[1],"tms-safe-area-bottom{padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"flex-col-hc,.",[1],"flex-col-vhc{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column}\n.",[1],"flex-col-vhc{-webkit-justify-content:center;justify-content:center}\n.",[1],"tms-facial-recognize .",[1],"title{display:-webkit-flex;display:flex;-webkit-flex-direction:column;flex-direction:column;margin:",[0,56]," ",[0,32]," 0}\n.",[1],"tms-facial-recognize .",[1],"title .",[1],"main-title{color:#000;font-size:",[0,40],";margin-bottom:",[0,10],"}\n.",[1],"tms-facial-recognize .",[1],"title .",[1],"sub-title{color:#7a818c;font-size:",[0,26],"}\n.",[1],"tms-facial-recognize .",[1],"info-card{background-color:#fff;border-radius:",[0,24],";box-shadow:0 ",[0,4]," ",[0,36]," 0 rgba(0,53,113,.04);box-sizing:border-box;height:",[0,228],";margin:",[0,48]," auto 0;padding:0 ",[0,40],";width:",[0,694],"}\n.",[1],"tms-facial-recognize .",[1],"info-card .",[1],"input-container{-webkit-align-items:center;align-items:center;display:-webkit-flex;display:flex;height:",[0,112],"}\n.",[1],"tms-facial-recognize .",[1],"info-card .",[1],"input-container:first-child{border-bottom:1px solid #eee}\n.",[1],"tms-facial-recognize .",[1],"info-card .",[1],"input-container .",[1],"text{color:#000;font-size:",[0,30],";width:",[0,158],"}\n.",[1],"tms-facial-recognize .",[1],"info-card .",[1],"input-container .",[1],"input{color:#333;-webkit-flex:1;flex:1;font-size:",[0,30],"}\n.",[1],"tms-facial-recognize .",[1],"info-card .",[1],"input-container .",[1],"place-style{color:#a6adb8;font-size:",[0,30],"}\n.",[1],"tms-facial-recognize .",[1],"desc{-webkit-align-items:center;align-items:center;color:#a7adb8;display:-webkit-flex;display:flex;font-size:12px;margin:",[0,32]," 0 0 ",[0,40],"}\n.",[1],"tms-facial-recognize .",[1],"desc::before{background:url(\x22https://static.img.tai.qq.com/mp/x/1a3645f39d3587115261226a26c58f5c.png\x22) no-repeat;background-size:100% auto;content:\x22\x22;display:inline-block;height:",[0,22],";margin-right:",[0,4],";width:",[0,22],"}\n.",[1],"tms-facial-recognize .",[1],"submit-btn{background-color:#3f82ff;border-radius:",[0,46],";bottom:",[0,134],";color:#fff;font-size:",[0,32],";left:50%;line-height:",[0,44],";margin:auto;padding:",[0,22]," 0;position:fixed;text-align:center;-webkit-transform:translateX(-50%);transform:translateX(-50%);width:",[0,630],"}\n.",[1],"tms-facial-recognize .",[1],"submit-btn.",[1],"disabled{background-color:#caced7}\n",],undefined,{path:"./modules/x/facialrecognize/copy-tms-ui/facial-recognize/index.wxss"});
}