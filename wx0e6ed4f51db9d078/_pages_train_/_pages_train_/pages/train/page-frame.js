var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/train/2020cashback/canvas-image/canvas-image',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/activation/index',{"backgroundColorTop":"#1F2B64","backgroundColorBottom":"#141D52","navigationStyle":"custom","enablePullDownRefresh":true,"usingComponents":{"canvas-image":"../2020cashback/canvas-image/canvas-image","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/addpasg/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/authorise/web/web',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/awakeMidPage/awakeMidPage',{"navigationBarTitleText":"携程火车票","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/booking/grab/grab',{"navigationBarTitleText":"填写抢票信息","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","disableScroll":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/booking/ordinary/ordinary',{"navigationBarTitleText":"订单填写","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationStyle":"custom","disableScroll":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/booking/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/bupiaolist/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/cancelrob/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/chenggong/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/common/components/NewCustomerRight/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/common/components/SwiperBanner/banner',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/double/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/face/face',{"navigationBarTitleText":"验证","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","disableScroll":true,"disableSwipeBack":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","authorization-float":"/cwx/component/authorizationFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/index/index',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/invitefriends/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/inviterob/inviterob',{"backgroundColorTop":"#051157","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#051157","navigationStyle":"custom","usingComponents":{"taskList":"/pages/market/directory/task/index","taskSignIn":"/pages/market/directory/taskSignIn/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"taskList":"view"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/journey/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/list/list',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/login12306/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode0/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode1/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode2/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode3/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages0/unlimitQRCode4/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode0/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode1/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode2/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode3/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/midpages1/unlimitQRCode4/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/offlinePage/offlinePage',{"navigationBarTitleText":"携程火车票","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/orderdetail/orderdetail',{"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"navigationBarBackgroundColor":"#0086F6","navigationBarTextStyle":"white","backgroundTextStyle":"light","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/orderdetail/ordinary/ordinary',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/otherlist/otherlist',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/passenger/passenger',{"navigationBarTitleText":"新增乘客","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare/SubscribeGuide/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare/loreal_bar/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare/robTaskModal/index',{"component":true,"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"renderer":"skyline"});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare/skyline',{"navigationBarTitleText":"携程抢票","navigationBarBackgroundColor":"#2884FF","usingComponents":{"swiper-banner":"/pages/train/common/components/SwiperBanner/banner","taskList":"/pages/market/directory/task/index","taskSignIn":"/pages/market/directory/taskSignIn/index","taskModal":"./robTaskModal/index","newGuestPop":"/pages/train/common/components/NewCustomerRight/index","subscribeGuide":"./SubscribeGuide/index","skyline_bar":"./loreal_bar/index","perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"},"componentPlaceholder":{"taskList":"view","taskSignIn":"view"},"disableScroll":true,"navigationStyle":"custom","lazyCodeLoading":"requiredComponents","renderer":"skyline","rendererOptions":{"skyline":{"defaultDisplayBlock":true,"defaultContentBox":true,"disableABTest":true}},"componentFramework":"glass-easel"});__wxCodeSpace__.addComponentStaticConfig('pages/train/robshare2/robshare2',{"navigationBarTitleText":"携程抢票","navigationBarBackgroundColor":"#2884FF","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/share/share',{"navigationBarTitleText":"携程火车票","backgroundColorTop":"#0086F6","backgroundColorBottom":"#EEF1F6","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","authorization-float":"/cwx/component/authorizationFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding10/shareLanding10',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding11/shareLanding11',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding12/shareLanding12',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding2/shareLanding2',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding3/shareLanding3',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding4/shareLanding4',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding5/shareLanding5',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding6/shareLanding6',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding7/shareLanding7',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding8/shareLanding8',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareLanding9/shareLanding9',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/shareWebView/shareWebView',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/staticPage/staticPage',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/subpages/testpage/testpage',{"navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/subscribe/subscribe',{"navigationBarTitleText":"携程火车票","navigationBarTextStyle":"white","navigationStyle":"custom","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/unlimitQRCode/unlimitQRCode',{"navigationBarTitleText":"携程旅行网-小程序欢迎您","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/webview/webview',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/wechatVideoChannelAssist/index',{"navigationBarTitleText":"携程火车票","navigationBarBackgroundColor":"#0086F6","usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.addComponentStaticConfig('pages/train/zhongzhuan/zhongzhuan',{"usingComponents":{"perinfo-protect-float":"/cwx/component/perInfoProtectFloat/index","CustomWrapper":"/taroBase/custom-wrapper","cimage":"/cwx/component/cimage/cimage","authorizationFloat":"/cwx/component/authorizationFloat/index","captcha_min":"/commonComponent/captcha_min/captcha"}});__wxCodeSpace__.setStyleScope('pages/train/common/components/NewCustomerRight/index','S');__wxCodeSpace__.setStyleScope('pages/train/common/components/SwiperBanner/banner','T');__wxCodeSpace__.setStyleScope('pages/train/robshare/SubscribeGuide/index','U');__wxCodeSpace__.setStyleScope('pages/train/robshare/loreal_bar/index','V');__wxCodeSpace__.setStyleScope('pages/train/robshare/robTaskModal/index','W');__wxCodeSpace__.setStyleScope('pages/train/robshare/skyline',undefined);__wxCodeSpace__.addTemplateDependencies("pages/train/addpasg/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/booking/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/bupiaolist/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/cancelrob/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/chenggong/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/double/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/invitefriends/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/inviterob/inviterob",["pages/train/common/components/robCouponPop/robCouponPop"]);__wxCodeSpace__.addTemplateDependencies("pages/train/journey/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/login12306/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode0/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode1/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode2/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode3/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages0/unlimitQRCode4/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode0/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode1/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode2/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode3/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/midpages1/unlimitQRCode4/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.addTemplateDependencies("pages/train/passenger/passenger",["pages/train/common/components/passengerInfoBox/passengerInfoBox"]);__wxCodeSpace__.addTemplateDependencies("pages/train/robshare/skyline",["pages/train/common/components/NewCustomerRight/index","pages/train/common/components/NewCustomerRight/newGuest.templates","pages/train/common/components/StudentCard/studentcard","pages/train/common/components/favoriteModal/favoriteModal","pages/train/common/components/robCouponPop/robCouponPop","pages/train/robshare/lostUserPop/lostUserPop"]);__wxCodeSpace__.addTemplateDependencies("pages/train/unlimitQRCode/unlimitQRCode",["pages/train/common/components/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.enableCodeChunk();__wxCodeSpace__.initializeCodeChunk("__COMMON__",["pages/train/common/components/NewCustomerRight/newGuest.templates","pages/train/common/components/StudentCard/studentcard","pages/train/common/components/favoriteModal/favoriteModal","pages/train/common/components/passengerInfoBox/passengerInfoBox","pages/train/common/components/robCouponPop/robCouponPop","pages/train/common/components/unlimitQRCode/unlimitQRCode","pages/train/robshare/lostUserPop/lostUserPop"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_0",["pages/train/2020cashback/canvas-image/canvas-image","pages/train/activation/index"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_1",["pages/train/addpasg/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_10",["pages/train/common/components/NewCustomerRight/index","pages/train/common/components/SwiperBanner/banner","pages/train/robshare/SubscribeGuide/index","pages/train/robshare/loreal_bar/index","pages/train/robshare/robTaskModal/index","pages/train/robshare/skyline"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_11",["pages/train/double/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_12",["pages/train/face/face"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_13",["pages/train/index/index"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_14",["pages/train/invitefriends/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_15",["pages/train/inviterob/inviterob"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_16",["pages/train/journey/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_17",["pages/train/list/list"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_18",["pages/train/login12306/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_19",["pages/train/midpages0/unlimitQRCode0/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_2",["pages/train/authorise/web/web"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_20",["pages/train/midpages0/unlimitQRCode1/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_21",["pages/train/midpages0/unlimitQRCode2/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_22",["pages/train/midpages0/unlimitQRCode3/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_23",["pages/train/midpages0/unlimitQRCode4/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_24",["pages/train/midpages1/unlimitQRCode0/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_25",["pages/train/midpages1/unlimitQRCode1/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_26",["pages/train/midpages1/unlimitQRCode2/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_27",["pages/train/midpages1/unlimitQRCode3/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_28",["pages/train/midpages1/unlimitQRCode4/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_29",["pages/train/offlinePage/offlinePage"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_3",["pages/train/awakeMidPage/awakeMidPage"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_30",["pages/train/orderdetail/orderdetail"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_31",["pages/train/orderdetail/ordinary/ordinary"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_32",["pages/train/otherlist/otherlist"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_33",["pages/train/passenger/passenger"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_34",["pages/train/robshare2/robshare2"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_35",["pages/train/share/share"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_36",["pages/train/shareLanding10/shareLanding10"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_37",["pages/train/shareLanding11/shareLanding11"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_38",["pages/train/shareLanding12/shareLanding12"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_39",["pages/train/shareLanding2/shareLanding2"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_4",["pages/train/booking/grab/grab"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_40",["pages/train/shareLanding3/shareLanding3"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_41",["pages/train/shareLanding4/shareLanding4"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_42",["pages/train/shareLanding5/shareLanding5"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_43",["pages/train/shareLanding6/shareLanding6"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_44",["pages/train/shareLanding7/shareLanding7"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_45",["pages/train/shareLanding8/shareLanding8"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_46",["pages/train/shareLanding9/shareLanding9"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_47",["pages/train/shareWebView/shareWebView"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_48",["pages/train/staticPage/staticPage"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_49",["pages/train/subpages/testpage/testpage"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_5",["pages/train/booking/ordinary/ordinary"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_50",["pages/train/subscribe/subscribe"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_51",["pages/train/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_52",["pages/train/webview/webview"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_53",["pages/train/wechatVideoChannelAssist/index"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_54",["pages/train/zhongzhuan/zhongzhuan"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_6",["pages/train/booking/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_7",["pages/train/bupiaolist/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_8",["pages/train/cancelrob/unlimitQRCode/unlimitQRCode"]);__wxCodeSpace__.initializeCodeChunk("pages/train/chunk_9",["pages/train/chenggong/unlimitQRCode/unlimitQRCode"]);var __globalThis=(typeof __vd_version_info__!=='undefined'&&typeof __vd_version_info__.globalThis!=='undefined')?__vd_version_info__.globalThis:window;var __webviewId__=__webviewId__;var __wxAppCode__= __wxAppCode__||{};var __subPageFrameReady__=__globalThis.__subPageFrameReady__||function(){};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var __subPageFrameStartTime__=Date.now();;/*v0.5vv_20211229_syb_scopedata*/__globalThis.__wcc_version__='v0.5vv_20211229_syb_scopedata';__globalThis.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
var outerGlobal=typeof __globalThis==='undefined'?window:__globalThis;$gwx45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
if(typeof global==='undefined'){if (typeof __GWX_GLOBAL__==='undefined')global={};else global=__GWX_GLOBAL__;}if(typeof __WXML_GLOBAL__ === 'undefined') {__WXML_GLOBAL__={};
}__WXML_GLOBAL__.modules = __WXML_GLOBAL__.modules || {};
if (typeof $gwx === 'function') $gwx('init', global);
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
var z=__WXML_GLOBAL__.ops_set.$gwx45 || [];
function gz$gwx45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_1)return __WXML_GLOBAL__.ops_cached.$gwx45_1
__WXML_GLOBAL__.ops_cached.$gwx45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'new-guest-panel'])
Z([a,[3,'new-guest-panel\x27'],[[2,'?:'],[[6],[[7],[3,'data']],[3,'IsHaveRights']],[1,''],[1,'no-rights']]])
Z([[6],[[7],[3,'data']],[3,'needShow']])
Z([3,'onClickReceiveNewGuestBtn'])
Z([3,'btn-get'])
Z([3,'\n            限时免费领\n        '])
Z([3,'tit'])
Z([3,'price'])
Z([a,[[6],[[7],[3,'data']],[3,'OriginPrice']]])
Z([[6],[[7],[3,'data']],[3,'TitleUrl']])
Z([[6],[[7],[3,'data']],[3,'JumpUrl']])
Z([3,'onClickGoNewGuestRule'])
Z([3,'ifont-qus'])
Z([3,'list'])
Z([[6],[[7],[3,'data']],[3,'RightList']])
Z([3,'item'])
Z([[6],[[7],[3,'item']],[3,'IconUrl']])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'Name']]])
Z([3,'desc'])
Z([a,[[6],[[7],[3,'item']],[3,'Desc']]])
Z([3,'coupon-guide-app'])
Z(z[21])
Z([3,'gotoOtherPage'])
Z(z[4])
Z([3,'banner'])
Z([[6],[[7],[3,'data']],[3,'ButtonUrl']])
Z([3,'\n        去领取\n    '])
Z(z[6])
Z(z[7])
Z([a,[[6],[[7],[3,'data']],[3,'Price']]])
Z([3,'https://images3.c-ctrip.com/train/2023-3/app-maipiao/12.14/APPdaoliu/wenan_home.png'])
Z([[6],[[7],[3,'data']],[3,'RuleUrl']])
Z(z[23])
Z(z[12])
Z(z[32])
Z(z[13])
Z([[6],[[7],[3,'data']],[3,'EntranceGiftList']])
Z([3,'ImgUrl'])
Z(z[15])
Z([[6],[[7],[3,'item']],[3,'ImgUrl']])
Z(z[17])
Z([a,[[6],[[7],[3,'item']],[3,'Title']]])
Z(z[19])
Z([a,[[6],[[7],[3,'item']],[3,'SubTitle']]])
Z([3,'new-guest-panel-mini'])
Z(z[45])
Z([a,[3,'background-image: url(\x27'],[[6],[[7],[3,'data']],[3,'bgImg']],[3,'\x27);']])
Z(z[6])
Z([3,'img1'])
Z([3,'aspectFit'])
Z([3,'https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/wenan-liebiao1.png'])
Z([3,'price number-zx2'])
Z([a,[[6],[[7],[3,'data']],[3,'price']]])
Z([3,'img2'])
Z(z[50])
Z([3,'https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/wenan-liebiao2.png'])
Z(z[13])
Z([[6],[[7],[3,'data']],[3,'descList']])
Z([3,'tag'])
Z([a,[[6],[[7],[3,'item']],[3,'content']]])
Z([3,'onClickOpenNewGuestPop'])
Z([3,'check'])
Z([3,'查看'])
Z([3,'new-guest-slideup'])
Z([3,'hideBackDrop'])
Z([3,'backmask active'])
Z(z[64])
Z(z[65])
Z([3,'ifont-closed-line'])
Z(z[6])
Z([3,'p'])
Z([a,z[8][1]])
Z(z[9])
Z([3,'expire'])
Z([a,[[6],[[7],[3,'data']],[3,'ExpireTimeDesc']]])
Z([[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'RightListType2']],[3,'length']],[1,0]])
Z([3,'return-cash-card-box'])
Z([[6],[[7],[3,'data']],[3,'RightListType2']])
Z([3,'return-cash-card'])
Z([3,'left'])
Z([3,'amount'])
Z([a,[[6],[[7],[3,'item']],[3,'Price']]])
Z([3,'元\n                '])
Z([3,'cont'])
Z(z[17])
Z([a,z[18][1]])
Z(z[19])
Z([a,z[20][1]])
Z([3,'box'])
Z([3,'sub'])
Z([a,[3,'另享'],[[6],[[6],[[7],[3,'data']],[3,'RightListType1']],[3,'length']],[3,'项免费权益']])
Z(z[13])
Z([[6],[[7],[3,'data']],[3,'RightListType1']])
Z(z[15])
Z([3,'icon'])
Z(z[16])
Z(z[84])
Z(z[17])
Z([a,z[18][1]])
Z(z[19])
Z([a,z[20][1]])
Z([3,'value'])
Z([3,'价值'])
Z([a,z[82][1],[3,'元']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_1);return __WXML_GLOBAL__.ops_cached.$gwx45_1
}
function gz$gwx45_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_2)return __WXML_GLOBAL__.ops_cached.$gwx45_2
__WXML_GLOBAL__.ops_cached.$gwx45_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'student-card'])
Z([[2,'||'],[[6],[[7],[3,'studentCardInfo']],[3,'IsReceived']],[[6],[[7],[3,'studentCardInfo']],[3,'IsCanReceive']]])
Z([3,'banner-jinli'])
Z([3,'toStudentCardPage'])
Z([3,'btn-go'])
Z([[2,'?:'],[[2,'=='],[[7],[3,'from']],[1,'robshare']],[1,'train_grab_hpstudent'],[1,'train_inquire_hpstudent']])
Z([[2,'?:'],[[6],[[7],[3,'studentCardInfo']],[3,'IsReceived']],[[6],[[7],[3,'studentCardInfo']],[3,'CardDetailUrl']],[[6],[[7],[3,'studentCardInfo']],[3,'ReceiveCardUrl']]])
Z([a,[[2,'?:'],[[6],[[7],[3,'studentCardInfo']],[3,'IsReceived']],[1,'去查看'],[1,'学生免费领']]])
})(__WXML_GLOBAL__.ops_cached.$gwx45_2);return __WXML_GLOBAL__.ops_cached.$gwx45_2
}
function gz$gwx45_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_3)return __WXML_GLOBAL__.ops_cached.$gwx45_3
__WXML_GLOBAL__.ops_cached.$gwx45_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'favoriteModal'])
Z([3,'hideBackDrop'])
Z([3,'preventBackMove'])
Z([3,'backmask active'])
Z(z[1])
Z([3,'pop-add-tips'])
Z([3,'add-top'])
Z([3,'add-arr'])
Z([3,'txt'])
Z([3,'添加到我的小程序'])
Z([3,'pop-mid-bd-f'])
Z([3,'pop-collect-f'])
Z([3,'hideBackdrop'])
Z([3,'ifont-closed'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_3);return __WXML_GLOBAL__.ops_cached.$gwx45_3
}
function gz$gwx45_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_4)return __WXML_GLOBAL__.ops_cached.$gwx45_4
__WXML_GLOBAL__.ops_cached.$gwx45_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'passengerInfoBox-passenger'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,3]],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']]])
Z([3,'book-tips'])
Z([3,'请确保乘车区段与学生证上的优惠区间保持一致，否则无法取票，目前仅支持大学生购买线上学生票'])
Z([[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']])
Z([3,'book-tips linear'])
Z([3,'护照姓名需严格按照要求填写，否则影响取票'])
Z([3,'toPassportInfo'])
Z([3,'fr tblue'])
Z([3,'填写说明'])
Z([[8],'passengerInfoBoxData',[[7],[3,'passengerInfoBoxData']]])
Z([3,'passengerInfoBox-psgtype--actionsheet'])
Z([[2,'&&'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'IsENName']],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']],[[2,'==='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Nationality']],[1,'CN']]]]])
Z(z[10])
Z([3,'passengerInfoBox-enname'])
Z(z[10])
Z([3,'passengerInfoBox-fullname'])
Z(z[10])
Z([3,'passengerInfoBox-cardtype'])
Z(z[10])
Z([3,'passengerInfoBox-cardnum'])
Z([[2,'||'],[[2,'||'],[[7],[3,'isNewValidHKMacao']],[[2,'==='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']]],[[2,'==='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']]])
Z(z[10])
Z([3,'passengerInfoBox-nationality'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'回乡证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'台胞证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']]])
Z(z[10])
Z([3,'passengerInfoBox-birth'])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'回乡证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'台胞证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']]])
Z(z[10])
Z([3,'passengerInfoBox-limitDate'])
Z([[9],[[8],'passengerInfoBoxData',[[7],[3,'passengerInfoBoxData']]],[[8],'mobileTipsShow',[[7],[3,'mobileTipsShow']]]])
Z([3,'passengerInfoBox-mobile'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'二代身份证']],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']]],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'港澳台居民居住证']]],[[2,'||'],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']],[[2,'!=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Nationality']],[1,'CN']]]])
Z(z[10])
Z([3,'passengerInfoBox-email'])
Z([3,'passengerInfoBox-booking-popup'])
Z(z[10])
Z([3,'passengerInfoBox-psgtype--line-display'])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'IsENName']])
Z(z[10])
Z(z[14])
Z(z[10])
Z(z[16])
Z([[2,'!'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'isChild']]])
Z(z[10])
Z(z[18])
Z(z[10])
Z(z[20])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'isChild']],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'回乡证']]],[[2,'=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'台胞证']]])
Z(z[10])
Z(z[26])
Z([3,'confirmEditPsg'])
Z([3,'item btn-pasg'])
Z([3,'确定'])
Z([3,'passengerInfoBox-booking-embed'])
Z(z[10])
Z([3,'passengerInfoBox-psgtype--input'])
Z(z[38])
Z(z[10])
Z(z[14])
Z(z[10])
Z(z[16])
Z(z[43])
Z(z[10])
Z(z[18])
Z(z[10])
Z(z[20])
Z(z[48])
Z(z[10])
Z(z[26])
Z([3,'passengerInfoBox-invite'])
Z(z[10])
Z(z[56])
Z(z[38])
Z(z[10])
Z(z[14])
Z(z[10])
Z(z[16])
Z(z[43])
Z(z[10])
Z(z[18])
Z(z[10])
Z(z[20])
Z(z[24])
Z(z[10])
Z(z[26])
Z(z[10])
Z(z[29])
Z([3,'passengerInfoBox-psgtype--line-select'])
Z([3,'item add-box'])
Z([3,'label'])
Z([3,'乘客类型'])
Z([3,'add-type'])
Z([3,'selectPasType'])
Z([[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,1]],[1,'current'],[1,'']])
Z([3,'1'])
Z([3,'成人'])
Z(z[93])
Z([[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,3]],[1,'current'],[1,'']])
Z([3,'3'])
Z([3,'学生'])
Z(z[93])
Z([[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,2]],[1,'current'],[1,'']])
Z([3,'2'])
Z([3,'儿童'])
Z(z[37])
Z([3,'item'])
Z(z[90])
Z(z[91])
Z([3,'cont'])
Z([[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,1]])
Z([3,'current'])
Z(z[96])
Z([[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,3]])
Z(z[111])
Z(z[100])
Z([[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,2]])
Z(z[111])
Z(z[104])
Z(z[11])
Z(z[106])
Z(z[90])
Z(z[91])
Z([3,'cont pasg-type'])
Z([[6],[[7],[3,'passengerInfoBoxData']],[3,'pasgTypes']])
Z(z[93])
Z([a,[3,'type '],[[2,'?:'],[[2,'==='],[[7],[3,'index']],[[6],[[7],[3,'passengerInfoBoxData']],[3,'curPasgIndex']]],[1,'cur'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'ifont-radio'])
Z([a,[[6],[[7],[3,'item']],[3,'name']],[3,'\n          ']])
Z(z[56])
Z([3,'selectPasTypeForInvite'])
Z([3,'item arr'])
Z(z[90])
Z(z[91])
Z(z[109])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,1]],[1,'成人'],[[2,'?:'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,3]],[1,'学生'],[1,'儿童']]]])
Z(z[16])
Z(z[106])
Z([[2,'!'],[[6],[[7],[3,'passengerInfoBoxData']],[3,'showEditPop']]])
Z([3,'showNameTips'])
Z([3,'label name'])
Z([3,'姓名'])
Z([3,'ifont-detail'])
Z(z[90])
Z(z[142])
Z(z[143])
Z(z[109])
Z([3,'inputPsgName'])
Z([3,'input-txt'])
Z([3,'与乘客证件姓名一致'])
Z([3,'placeholder-color'])
Z([3,'width: 75%'])
Z([3,'text'])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'CNName']])
Z([[2,'&&'],[[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'二代身份证']],[[2,'!'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']],[[2,'||'],[[2,'==='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Nationality']],[1,'CN']],[[2,'!'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Nationality']]]]]]])
Z([3,'switchLanguage'])
Z([3,'switch-country'])
Z([3,'z-index: 100'])
Z([3,'cn current'])
Z([3,'中'])
Z([3,'en'])
Z([3,'英'])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedNameWarn']])
Z([3,'warn'])
Z([a,[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'nameWarn']]])
Z(z[14])
Z(z[106])
Z(z[139])
Z(z[140])
Z([3,'label ename'])
Z([3,'姓 (英文)'])
Z(z[143])
Z([3,'s'])
Z([3,'Surname'])
Z(z[90])
Z(z[171])
Z(z[173])
Z(z[174])
Z(z[109])
Z([3,'inputPsgLastName'])
Z(z[149])
Z([3,'如：Zhang'])
Z(z[151])
Z(z[152])
Z(z[153])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'ENLastName']])
Z([[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'外国人永久居留身份证']])
Z(z[156])
Z(z[157])
Z(z[158])
Z([3,'cn'])
Z(z[160])
Z([3,'en current'])
Z(z[162])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedLastNameWarn']])
Z(z[164])
Z([a,[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'enNameWarn']]])
Z(z[106])
Z(z[139])
Z(z[140])
Z(z[170])
Z([3,'名 (英文)'])
Z(z[173])
Z([3,'Given name'])
Z(z[90])
Z(z[202])
Z(z[173])
Z(z[204])
Z(z[109])
Z([3,'inputPsgFirstName'])
Z(z[149])
Z([3,'如：San'])
Z(z[151])
Z(z[153])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'ENFirstName']])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedFirstNameWarn']])
Z(z[164])
Z([a,z[197][1]])
Z([3,'passengerInfoBox-enname--noswitch'])
Z(z[106])
Z(z[139])
Z(z[140])
Z(z[170])
Z(z[171])
Z(z[143])
Z(z[173])
Z(z[174])
Z(z[90])
Z(z[171])
Z(z[173])
Z(z[174])
Z(z[109])
Z(z[180])
Z(z[149])
Z(z[182])
Z(z[151])
Z(z[153])
Z(z[186])
Z(z[195])
Z(z[164])
Z([a,z[197][1]])
Z(z[106])
Z(z[139])
Z(z[140])
Z(z[170])
Z(z[202])
Z(z[173])
Z(z[204])
Z(z[90])
Z(z[202])
Z(z[173])
Z(z[204])
Z(z[109])
Z(z[210])
Z(z[149])
Z(z[212])
Z(z[151])
Z(z[153])
Z(z[215])
Z(z[216])
Z(z[164])
Z([a,z[197][1]])
Z(z[23])
Z([3,'tapToSelectNation'])
Z(z[106])
Z([3,'labels-wrap'])
Z(z[90])
Z([3,'国籍'])
Z([3,'label tiny'])
Z([3,'(国家/地区)'])
Z([3,'tblue'])
Z([a,[[6],[[7],[3,'passengerInfoBoxData']],[3,'nationalityName']]])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedNationalityWarn']])
Z(z[164])
Z([a,[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'nationalityWarn']]])
Z(z[20])
Z(z[106])
Z(z[90])
Z([3,'证件号码'])
Z(z[109])
Z([3,'inputPsgCardNum'])
Z([3,'checkNumberNeedRest'])
Z([3,'inputPsgCardNumHandler'])
Z(z[149])
Z([3,'与乘客证件号码一致'])
Z(z[151])
Z(z[153])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'showNo']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'isChild']],[[6],[[7],[3,'passengerInfoBoxData']],[3,'from']]])
Z([3,'showAddChildTips'])
Z([3,'child-txt'])
Z([3,'没有儿童证件？'])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedIdWarn']])
Z(z[164])
Z([a,[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'idWarn']]])
Z(z[31])
Z([3,'item bder'])
Z(z[90])
Z([3,'手机号码'])
Z([3,'padding-right: 20rpx'])
Z([3,'(+86)'])
Z(z[109])
Z([3,'checkMobileNumberNeedRest'])
Z([3,'inputMobileHandler'])
Z(z[149])
Z([3,'11'])
Z([3,'乘客本人11位手机号'])
Z(z[151])
Z(z[153])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'showMobile']])
Z([[7],[3,'mobileTipsShow']])
Z([3,'book-tips tips-phone'])
Z([3,'根据12306要求，需提供每名乘客的手机号，手机号有误或填写他人手机号会导致购票失败。老人、未成年人等重点旅客，可填写亲友手机号。'])
Z(z[34])
Z(z[106])
Z(z[90])
Z([3,'电子邮箱'])
Z(z[109])
Z([3,'inputEmail'])
Z([3,'checkEmailNumberNeedRest'])
Z([3,'inputEmailHandler'])
Z(z[149])
Z([3,'请输入电子邮箱'])
Z(z[151])
Z(z[153])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Email']])
Z(z[18])
Z([3,'showCardType'])
Z(z[132])
Z(z[90])
Z([3,'证件类型'])
Z(z[109])
Z(z[271])
Z([a,[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']]])
Z(z[26])
Z(z[106])
Z(z[90])
Z([3,'出生日期'])
Z(z[109])
Z([3,'birthChange'])
Z([3,'2030-12-31'])
Z([3,'date'])
Z([3,'1890-01-01'])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Birthday']])
Z(z[271])
Z([3,'width: 250rpx; height: 48rpx; display: inline-block'])
Z([a,[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'Birthday']]])
Z([[2,'||'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isShowBirthWarn']],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedBirthWarn']]])
Z(z[164])
Z([a,[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'birthWarn']]])
Z(z[29])
Z(z[106])
Z(z[90])
Z([3,'有效期限'])
Z(z[109])
Z([3,'limitDateChange'])
Z(z[342])
Z([[6],[[7],[3,'passengerInfoBoxData']],[3,'todayString']])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'IdentityLimitDate']])
Z(z[271])
Z(z[346])
Z([a,[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'IdentityLimitDate']]])
Z([[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'isNeedLimitDateWarn']])
Z(z[164])
Z([a,[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'passengerEditStatus']],[3,'limitDateWarn']]])
Z([3,'identityName'])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,1]])
Z([3,'二代身份证'])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,2]])
Z([3,'护照'])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,7]])
Z([3,'回乡证'])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,8]])
Z([3,'台胞证'])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,28]])
Z([3,'外国人永久居留身份证'])
Z([[2,'=='],[[7],[3,'IdentityType']],[1,32]])
Z([3,'港澳台居民居住证'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_4);return __WXML_GLOBAL__.ops_cached.$gwx45_4
}
function gz$gwx45_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_5)return __WXML_GLOBAL__.ops_cached.$gwx45_5
__WXML_GLOBAL__.ops_cached.$gwx45_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'rob-coupon-pop'])
Z([3,'rob-pop-shadow'])
Z([[2,'?:'],[[2,'==='],[[7],[3,'showMask']],[1,'assistTaskSucceed']],[1,'task-reward-pop'],[1,'task-reward-pop task-receive-pop']])
Z([3,'pop-mid-box'])
Z([3,'task-reward-background'])
Z([3,'task-reward-title'])
Z([a,[[6],[[7],[3,'taskRwardInfo']],[3,'Title']]])
Z([[2,'==='],[[7],[3,'showMask']],[1,'assistTaskSucceed']])
Z([3,'task-reward-tip'])
Z([a,[3,'\n        '],[[6],[[7],[3,'taskRwardInfo']],[3,'Content']],[3,'\n      ']])
Z(z[7])
Z([3,'task-reward-tags'])
Z([3,'tag-container tag-left'])
Z([3,'kuaisu'])
Z([3,'https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_sudu.png'])
Z([3,'speed'])
Z([a,[[6],[[6],[[6],[[7],[3,'taskRwardInfo']],[3,'TrainRewardInfoList']],[1,0]],[3,'Content']]])
Z([3,'tag-container tag-right'])
Z([3,'sheng'])
Z([3,'https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_yuan.png'])
Z([a,[[6],[[6],[[6],[[7],[3,'taskRwardInfo']],[3,'TrainRewardInfoList']],[1,1]],[3,'Content']]])
Z([[2,'==='],[[7],[3,'showMask']],[1,'assistTaskReceived']])
Z(z[8])
Z([a,z[9][1],[[6],[[7],[3,'taskRwardInfo']],[3,'SubTitle']],z[9][3]])
Z(z[21])
Z([3,'task-reward-ticket'])
Z([3,'ticket-left'])
Z([3,'discount'])
Z([a,[[6],[[6],[[6],[[7],[3,'taskRwardInfo']],[3,'CouponList']],[1,0]],[3,'Amount']]])
Z([a,[[6],[[6],[[6],[[7],[3,'taskRwardInfo']],[3,'CouponList']],[1,0]],[3,'Unit']]])
Z([3,'ticket-stick'])
Z([3,'ticket-right'])
Z([3,'ticket-info'])
Z([3,'ticket-title'])
Z([a,[[6],[[6],[[6],[[7],[3,'taskRwardInfo']],[3,'CouponList']],[1,0]],[3,'Title']]])
Z([3,'ticket-desc'])
Z([a,[[6],[[6],[[6],[[7],[3,'taskRwardInfo']],[3,'CouponList']],[1,0]],[3,'SubTitle']]])
Z(z[21])
Z([3,'onClickGoToTaskPage'])
Z([3,'task-reward-btn'])
Z([3,'\n        立即浏览\n      '])
Z(z[21])
Z([3,'countdown'])
Z([a,z[9][1],[[7],[3,'taskCountDownText']],z[9][3]])
Z(z[7])
Z([3,'onClickHideTaskPop'])
Z(z[39])
Z([3,'\n        我知道了\n      '])
})(__WXML_GLOBAL__.ops_cached.$gwx45_5);return __WXML_GLOBAL__.ops_cached.$gwx45_5
}
function gz$gwx45_6(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_6)return __WXML_GLOBAL__.ops_cached.$gwx45_6
__WXML_GLOBAL__.ops_cached.$gwx45_6=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
Z([3,'wx_unlimit_qrcode_wrap'])
Z([3,'widthFix'])
Z([3,'https://images4.c-ctrip.com/img3/marketing/2017/08/wx_marathon/user_photo03.png'])
Z([3,'loading_tips'])
Z([3,'精彩内容加载中'])
Z([3,'ani_dot'])
Z([3,'...'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_6);return __WXML_GLOBAL__.ops_cached.$gwx45_6
}
function gz$gwx45_7(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_7)return __WXML_GLOBAL__.ops_cached.$gwx45_7
__WXML_GLOBAL__.ops_cached.$gwx45_7=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'lostUserPop'])
Z([[2,'==='],[[7],[3,'lostUserPopType']],[1,'index']])
Z([3,'hideBackDrop'])
Z([3,'backmask active'])
Z([3,'coin-decoration'])
Z([3,'widthFix'])
Z([3,'https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/jinbi@3x.png'])
Z([a,[3,'width:100%;top:'],[[2,'?:'],[[2,'==='],[[7],[3,'lostUserPopType']],[1,'index']],[1,'19%'],[1,'233rpx']]])
Z([3,'pop-lost-sec'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'lostUserPopDetail']],[3,'AlertTitle']]])
Z([3,''])
Z([3,'onClickLostUserRuleBtn'])
Z([[2,'||'],[[6],[[7],[3,'lostUserPopDetail']],[3,'RuleUrl']],[[6],[[7],[3,'lostUserSwiperDetail']],[3,'RuleUrl']]])
Z([3,'aspectFit'])
Z([3,'https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/wenhao.png'])
Z([3,'height:29rpx;width:29rpx'])
Z([a,[3,'subtitle '],[[2,'?:'],[[2,'==='],[[7],[3,'lostUserPopType']],[1,'index']],[1,''],[1,'hidden']]])
Z([a,[[6],[[7],[3,'lostUserPopDetail']],[3,'AlertSubTitle']]])
Z([3,'coupon-list'])
Z([3,'item'])
Z([[2,'||'],[[6],[[7],[3,'lostUserPopDetail']],[3,'AlertGiftList']],[[4],[[5]]]])
Z([3,'index'])
Z([3,'coupon-container'])
Z([3,'coupon-left'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'item']],[3,'Price']]])
Z([a,[3,'\n                        '],[[6],[[7],[3,'item']],[3,'Unit']],[3,'\n                        ']])
Z([[6],[[7],[3,'item']],[3,'Tag']])
Z([3,'tag'])
Z([a,[[6],[[7],[3,'item']],[3,'Tag']]])
Z([3,'coupon-right'])
Z([3,'coupon-title'])
Z([a,[[6],[[7],[3,'item']],[3,'Title']]])
Z([3,'coupon-desc'])
Z([a,[[6],[[7],[3,'item']],[3,'SubTitle']]])
Z([[6],[[7],[3,'item']],[3,'IsSend']])
Z([3,'receive-tag'])
Z([3,'已领取'])
Z([3,'pop-botm'])
Z(z[1])
Z([3,'onClickLosrUserSubscribeBtn'])
Z([3,'\n                    知道了\n                '])
Z(z[2])
Z([3,'知道了'])
Z([3,'tips'])
Z([a,[[6],[[7],[3,'lostUserPopDetail']],[3,'AlertTip']]])
Z(z[2])
Z([3,'ifont-closed'])
Z([[2,'!=='],[[7],[3,'lostUserPopType']],[1,'index']])
Z([3,'assist-info'])
Z([3,'top: -60rpx;width:100%'])
Z(z[14])
Z([3,'https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/pop/%E6%96%87%E6%A1%882.png'])
Z([a,[3,'您的好友已获得'],[[7],[3,'GrabAccelNumber']],[3,'个助力包']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_7);return __WXML_GLOBAL__.ops_cached.$gwx45_7
}
__WXML_GLOBAL__.ops_set.$gwx45=z;
__WXML_GLOBAL__.ops_init.$gwx45=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml','./pages/train/common/components/StudentCard/studentcard.wxml','./pages/train/common/components/favoriteModal/favoriteModal.wxml','./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml','./pages/train/common/components/robCouponPop/robCouponPop.wxml','./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml','./pages/train/robshare/lostUserPop/lostUserPop.wxml'];d_[x[0]]={}
d_[x[0]]["new-guest-panel"]=function(e,s,r,gg){
var z=gz$gwx45_1()
var b=x[0]+':new-guest-panel'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,2,e,s,gg)){xC.wxVkey=1
var oD=_mz(z,'button',['bindtap',3,'class',1],[],e,s,gg)
var fE=_oz(z,5,e,s,gg)
_(oD,fE)
_(xC,oD)
}
var cF=_n('view')
_rz(z,cF,'class',6,e,s,gg)
var oH=_n('view')
_rz(z,oH,'class',7,e,s,gg)
var cI=_oz(z,8,e,s,gg)
_(oH,cI)
_(cF,oH)
var oJ=_n('image')
_rz(z,oJ,'src',9,e,s,gg)
_(cF,oJ)
var hG=_v()
_(cF,hG)
if(_oz(z,10,e,s,gg)){hG.wxVkey=1
var lK=_mz(z,'view',['bindtap',11,'class',1],[],e,s,gg)
_(hG,lK)
}
hG.wxXCkey=1
_(oB,cF)
var aL=_n('view')
_rz(z,aL,'class',13,e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_n('view')
_rz(z,fS,'class',15,oP,bO,gg)
var cT=_n('image')
_rz(z,cT,'src',16,oP,bO,gg)
_(fS,cT)
var hU=_n('view')
_rz(z,hU,'class',17,oP,bO,gg)
var oV=_oz(z,18,oP,bO,gg)
_(hU,oV)
_(fS,hU)
var cW=_n('view')
_rz(z,cW,'class',19,oP,bO,gg)
var oX=_oz(z,20,oP,bO,gg)
_(cW,oX)
_(fS,cW)
_(xQ,fS)
return xQ
}
tM.wxXCkey=2
_2z(z,14,eN,e,s,gg,tM,'item','index','')
_(oB,aL)
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["coupon-guide-app"]=function(e,s,r,gg){
var z=gz$gwx45_1()
var b=x[0]+':coupon-guide-app'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',22,e,s,gg)
var xC=_mz(z,'button',['bindtap',23,'class',1,'data-source',2,'data-url',3],[],e,s,gg)
var oD=_oz(z,27,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',28,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',29,e,s,gg)
var oH=_oz(z,30,e,s,gg)
_(hG,oH)
_(fE,hG)
var cI=_n('image')
_rz(z,cI,'src',31,e,s,gg)
_(fE,cI)
var cF=_v()
_(fE,cF)
if(_oz(z,32,e,s,gg)){cF.wxVkey=1
var oJ=_mz(z,'view',['bindtap',33,'class',1,'data-url',2],[],e,s,gg)
_(cF,oJ)
}
cF.wxXCkey=1
_(oB,fE)
var lK=_n('view')
_rz(z,lK,'class',36,e,s,gg)
var aL=_v()
_(lK,aL)
var tM=function(bO,eN,oP,gg){
var oR=_n('view')
_rz(z,oR,'class',39,bO,eN,gg)
var fS=_n('image')
_rz(z,fS,'src',40,bO,eN,gg)
_(oR,fS)
var cT=_n('view')
_rz(z,cT,'class',41,bO,eN,gg)
var hU=_oz(z,42,bO,eN,gg)
_(cT,hU)
_(oR,cT)
var oV=_n('view')
_rz(z,oV,'class',43,bO,eN,gg)
var cW=_oz(z,44,bO,eN,gg)
_(oV,cW)
_(oR,oV)
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,37,tM,e,s,gg,aL,'item','index','ImgUrl')
_(oB,lK)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["new-guest-panel-mini"]=function(e,s,r,gg){
var z=gz$gwx45_1()
var b=x[0]+':new-guest-panel-mini'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',46,'style',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',48,e,s,gg)
var oD=_mz(z,'image',['class',49,'mode',1,'src',2],[],e,s,gg)
_(xC,oD)
var fE=_n('text')
_rz(z,fE,'class',52,e,s,gg)
var cF=_oz(z,53,e,s,gg)
_(fE,cF)
_(xC,fE)
var hG=_mz(z,'image',['class',54,'mode',1,'src',2],[],e,s,gg)
_(xC,hG)
_(oB,xC)
var oH=_n('view')
_rz(z,oH,'class',57,e,s,gg)
var cI=_v()
_(oH,cI)
var oJ=function(aL,lK,tM,gg){
var bO=_n('view')
_rz(z,bO,'class',59,aL,lK,gg)
var oP=_oz(z,60,aL,lK,gg)
_(bO,oP)
_(tM,bO)
return tM
}
cI.wxXCkey=2
_2z(z,58,oJ,e,s,gg,cI,'item','index','')
_(oB,oH)
var xQ=_mz(z,'view',['bindtap',61,'class',1],[],e,s,gg)
var oR=_oz(z,63,e,s,gg)
_(xQ,oR)
_(oB,xQ)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["new-guest-slideup"]=function(e,s,r,gg){
var z=gz$gwx45_1()
var b=x[0]+':new-guest-slideup'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/NewCustomerRight/newGuest.templates.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',65,'class',1],[],e,s,gg)
_(r,oB)
var xC=_n('view')
_rz(z,xC,'class',67,e,s,gg)
var fE=_mz(z,'view',['bindtap',68,'class',1],[],e,s,gg)
_(xC,fE)
var cF=_n('view')
_rz(z,cF,'class',70,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',71,e,s,gg)
var oH=_oz(z,72,e,s,gg)
_(hG,oH)
_(cF,hG)
var cI=_n('image')
_rz(z,cI,'src',73,e,s,gg)
_(cF,cI)
_(xC,cF)
var oJ=_n('view')
_rz(z,oJ,'class',74,e,s,gg)
var lK=_oz(z,75,e,s,gg)
_(oJ,lK)
_(xC,oJ)
var oD=_v()
_(xC,oD)
if(_oz(z,76,e,s,gg)){oD.wxVkey=1
var aL=_n('view')
_rz(z,aL,'class',77,e,s,gg)
var tM=_v()
_(aL,tM)
var eN=function(oP,bO,xQ,gg){
var fS=_n('view')
_rz(z,fS,'class',79,oP,bO,gg)
var cT=_n('view')
_rz(z,cT,'class',80,oP,bO,gg)
var hU=_n('text')
_rz(z,hU,'class',81,oP,bO,gg)
var oV=_oz(z,82,oP,bO,gg)
_(hU,oV)
_(cT,hU)
var cW=_oz(z,83,oP,bO,gg)
_(cT,cW)
_(fS,cT)
var oX=_n('view')
_rz(z,oX,'class',84,oP,bO,gg)
var lY=_n('view')
_rz(z,lY,'class',85,oP,bO,gg)
var aZ=_oz(z,86,oP,bO,gg)
_(lY,aZ)
_(oX,lY)
var t1=_n('view')
_rz(z,t1,'class',87,oP,bO,gg)
var e2=_oz(z,88,oP,bO,gg)
_(t1,e2)
_(oX,t1)
_(fS,oX)
_(xQ,fS)
return xQ
}
tM.wxXCkey=2
_2z(z,78,eN,e,s,gg,tM,'item','index','')
_(oD,aL)
}
var b3=_n('view')
_rz(z,b3,'class',89,e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',90,e,s,gg)
var x5=_oz(z,91,e,s,gg)
_(o4,x5)
_(b3,o4)
var o6=_n('view')
_rz(z,o6,'class',92,e,s,gg)
var f7=_v()
_(o6,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_n('view')
_rz(z,lCB,'class',94,o0,h9,gg)
var aDB=_mz(z,'image',['class',95,'src',1],[],o0,h9,gg)
_(lCB,aDB)
var tEB=_n('view')
_rz(z,tEB,'class',97,o0,h9,gg)
var eFB=_n('view')
_rz(z,eFB,'class',98,o0,h9,gg)
var bGB=_oz(z,99,o0,h9,gg)
_(eFB,bGB)
_(tEB,eFB)
var oHB=_n('view')
_rz(z,oHB,'class',100,o0,h9,gg)
var xIB=_oz(z,101,o0,h9,gg)
_(oHB,xIB)
_(tEB,oHB)
_(lCB,tEB)
var oJB=_n('view')
_rz(z,oJB,'class',102,o0,h9,gg)
var fKB=_n('text')
var cLB=_oz(z,103,o0,h9,gg)
_(fKB,cLB)
_(oJB,fKB)
var hMB=_n('text')
var oNB=_oz(z,104,o0,h9,gg)
_(hMB,oNB)
_(oJB,hMB)
_(lCB,oJB)
_(cAB,lCB)
return cAB
}
f7.wxXCkey=2
_2z(z,93,c8,e,s,gg,f7,'item','index','')
_(b3,o6)
_(xC,b3)
oD.wxXCkey=1
_(r,xC)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx45_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["student-card"]=function(e,s,r,gg){
var z=gz$gwx45_2()
var b=x[1]+':student-card'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/StudentCard/studentcard.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_mz(z,'button',['bindtap',3,'class',1,'data-ubt-key',2,'data-url',3],[],e,s,gg)
var fE=_oz(z,7,e,s,gg)
_(oD,fE)
_(xC,oD)
_(oB,xC)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx45_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["favoriteModal"]=function(e,s,r,gg){
var z=gz$gwx45_3()
var b=x[2]+':favoriteModal'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/favoriteModal/favoriteModal.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'catchtouchmove',1,'class',2],[],e,s,gg)
_(r,oB)
var xC=_mz(z,'view',['bindtap',4,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',6,e,s,gg)
var fE=_n('icon')
_rz(z,fE,'class',7,e,s,gg)
_(oD,fE)
var cF=_n('view')
_rz(z,cF,'class',8,e,s,gg)
var hG=_oz(z,9,e,s,gg)
_(cF,hG)
_(oD,cF)
_(xC,oD)
var oH=_n('view')
_rz(z,oH,'class',10,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',11,e,s,gg)
var oJ=_mz(z,'text',['bindtap',12,'class',1],[],e,s,gg)
_(cI,oJ)
_(oH,cI)
_(xC,oH)
_(r,xC)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx45_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["passengerInfoBox-passenger"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-passenger'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var oH=_n('view')
_rz(z,oH,'class',2,e,s,gg)
var cI=_oz(z,3,e,s,gg)
_(oH,cI)
_(oB,oH)
}
var xC=_v()
_(r,xC)
if(_oz(z,4,e,s,gg)){xC.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',5,e,s,gg)
var lK=_oz(z,6,e,s,gg)
_(oJ,lK)
var aL=_mz(z,'text',['bindtap',7,'class',1],[],e,s,gg)
var tM=_oz(z,9,e,s,gg)
_(aL,tM)
_(oJ,aL)
_(xC,oJ)
}
var eN=_v()
_(r,eN)
var bO=_oz(z,11,e,s,gg)
var oP=_gd(x[3],bO,e_,d_)
if(oP){
var xQ=_1z(z,10,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[3],6,18)
var oD=_v()
_(r,oD)
if(_oz(z,12,e,s,gg)){oD.wxVkey=1
var oR=_v()
_(oD,oR)
var fS=_oz(z,14,e,s,gg)
var cT=_gd(x[3],fS,e_,d_)
if(cT){
var hU=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[3],10,22)
}
else{oD.wxVkey=2
var oV=_v()
_(oD,oV)
var cW=_oz(z,16,e,s,gg)
var oX=_gd(x[3],cW,e_,d_)
if(oX){
var lY=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[3],13,22)
}
var aZ=_v()
_(r,aZ)
var t1=_oz(z,18,e,s,gg)
var e2=_gd(x[3],t1,e_,d_)
if(e2){
var b3=_1z(z,17,e,s,gg) || {}
var cur_globalf=gg.f
aZ.wxXCkey=3
e2(b3,b3,aZ,gg)
gg.f=cur_globalf
}
else _w(t1,x[3],18,22)
var o4=_v()
_(r,o4)
var x5=_oz(z,20,e,s,gg)
var o6=_gd(x[3],x5,e_,d_)
if(o6){
var f7=_1z(z,19,e,s,gg) || {}
var cur_globalf=gg.f
o4.wxXCkey=3
o6(f7,f7,o4,gg)
gg.f=cur_globalf
}
else _w(x5,x[3],23,22)
var c8=_v()
_(r,c8)
if(_oz(z,21,e,s,gg)){c8.wxVkey=1
var h9=_v()
_(c8,h9)
var o0=_oz(z,23,e,s,gg)
var cAB=_gd(x[3],o0,e_,d_)
if(cAB){
var oBB=_1z(z,22,e,s,gg) || {}
var cur_globalf=gg.f
h9.wxXCkey=3
cAB(oBB,oBB,h9,gg)
gg.f=cur_globalf
}
else _w(o0,x[3],29,22)
}
c8.wxXCkey=1
var fE=_v()
_(r,fE)
if(_oz(z,24,e,s,gg)){fE.wxVkey=1
var lCB=_v()
_(fE,lCB)
var aDB=_oz(z,26,e,s,gg)
var tEB=_gd(x[3],aDB,e_,d_)
if(tEB){
var eFB=_1z(z,25,e,s,gg) || {}
var cur_globalf=gg.f
lCB.wxXCkey=3
tEB(eFB,eFB,lCB,gg)
gg.f=cur_globalf
}
else _w(aDB,x[3],34,22)
}
var cF=_v()
_(r,cF)
if(_oz(z,27,e,s,gg)){cF.wxVkey=1
var bGB=_v()
_(cF,bGB)
var oHB=_oz(z,29,e,s,gg)
var xIB=_gd(x[3],oHB,e_,d_)
if(xIB){
var oJB=_1z(z,28,e,s,gg) || {}
var cur_globalf=gg.f
bGB.wxXCkey=3
xIB(oJB,oJB,bGB,gg)
gg.f=cur_globalf
}
else _w(oHB,x[3],39,22)
}
var fKB=_v()
_(r,fKB)
var cLB=_oz(z,31,e,s,gg)
var hMB=_gd(x[3],cLB,e_,d_)
if(hMB){
var oNB=_1z(z,30,e,s,gg) || {}
var cur_globalf=gg.f
fKB.wxXCkey=3
hMB(oNB,oNB,fKB,gg)
gg.f=cur_globalf
}
else _w(cLB,x[3],44,22)
var hG=_v()
_(r,hG)
if(_oz(z,32,e,s,gg)){hG.wxVkey=1
var cOB=_v()
_(hG,cOB)
var oPB=_oz(z,34,e,s,gg)
var lQB=_gd(x[3],oPB,e_,d_)
if(lQB){
var aRB=_1z(z,33,e,s,gg) || {}
var cur_globalf=gg.f
cOB.wxXCkey=3
lQB(aRB,aRB,cOB,gg)
gg.f=cur_globalf
}
else _w(oPB,x[3],49,22)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-booking-popup"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-booking-popup'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var fE=_v()
_(r,fE)
var cF=_oz(z,37,e,s,gg)
var hG=_gd(x[3],cF,e_,d_)
if(hG){
var oH=_1z(z,36,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[3],54,18)
var oB=_v()
_(r,oB)
if(_oz(z,38,e,s,gg)){oB.wxVkey=1
var cI=_v()
_(oB,cI)
var oJ=_oz(z,40,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,39,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],57,22)
}
else{oB.wxVkey=2
var tM=_v()
_(oB,tM)
var eN=_oz(z,42,e,s,gg)
var bO=_gd(x[3],eN,e_,d_)
if(bO){
var oP=_1z(z,41,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[3],60,22)
}
var xC=_v()
_(r,xC)
if(_oz(z,43,e,s,gg)){xC.wxVkey=1
var xQ=_v()
_(xC,xQ)
var oR=_oz(z,45,e,s,gg)
var fS=_gd(x[3],oR,e_,d_)
if(fS){
var cT=_1z(z,44,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[3],64,22)
var hU=_v()
_(xC,hU)
var oV=_oz(z,47,e,s,gg)
var cW=_gd(x[3],oV,e_,d_)
if(cW){
var oX=_1z(z,46,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[3],65,22)
}
var oD=_v()
_(r,oD)
if(_oz(z,48,e,s,gg)){oD.wxVkey=1
var lY=_v()
_(oD,lY)
var aZ=_oz(z,50,e,s,gg)
var t1=_gd(x[3],aZ,e_,d_)
if(t1){
var e2=_1z(z,49,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[3],70,22)
}
var b3=_mz(z,'view',['bindtap',51,'class',1],[],e,s,gg)
var o4=_oz(z,53,e,s,gg)
_(b3,o4)
_(r,b3)
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-booking-embed"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-booking-embed'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var fE=_v()
_(r,fE)
var cF=_oz(z,56,e,s,gg)
var hG=_gd(x[3],cF,e_,d_)
if(hG){
var oH=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[3],76,18)
var oB=_v()
_(r,oB)
if(_oz(z,57,e,s,gg)){oB.wxVkey=1
var cI=_v()
_(oB,cI)
var oJ=_oz(z,59,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,58,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],79,22)
}
else{oB.wxVkey=2
var tM=_v()
_(oB,tM)
var eN=_oz(z,61,e,s,gg)
var bO=_gd(x[3],eN,e_,d_)
if(bO){
var oP=_1z(z,60,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[3],82,22)
}
var xC=_v()
_(r,xC)
if(_oz(z,62,e,s,gg)){xC.wxVkey=1
var xQ=_v()
_(xC,xQ)
var oR=_oz(z,64,e,s,gg)
var fS=_gd(x[3],oR,e_,d_)
if(fS){
var cT=_1z(z,63,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[3],86,22)
var hU=_v()
_(xC,hU)
var oV=_oz(z,66,e,s,gg)
var cW=_gd(x[3],oV,e_,d_)
if(cW){
var oX=_1z(z,65,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[3],87,22)
}
var oD=_v()
_(r,oD)
if(_oz(z,67,e,s,gg)){oD.wxVkey=1
var lY=_v()
_(oD,lY)
var aZ=_oz(z,69,e,s,gg)
var t1=_gd(x[3],aZ,e_,d_)
if(t1){
var e2=_1z(z,68,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[3],91,22)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-invite"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-invite'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var fE=_v()
_(r,fE)
var cF=_oz(z,72,e,s,gg)
var hG=_gd(x[3],cF,e_,d_)
if(hG){
var oH=_1z(z,71,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[3],96,18)
var oB=_v()
_(r,oB)
if(_oz(z,73,e,s,gg)){oB.wxVkey=1
var cI=_v()
_(oB,cI)
var oJ=_oz(z,75,e,s,gg)
var lK=_gd(x[3],oJ,e_,d_)
if(lK){
var aL=_1z(z,74,e,s,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[3],99,22)
}
else{oB.wxVkey=2
var tM=_v()
_(oB,tM)
var eN=_oz(z,77,e,s,gg)
var bO=_gd(x[3],eN,e_,d_)
if(bO){
var oP=_1z(z,76,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[3],102,22)
}
var xC=_v()
_(r,xC)
if(_oz(z,78,e,s,gg)){xC.wxVkey=1
var xQ=_v()
_(xC,xQ)
var oR=_oz(z,80,e,s,gg)
var fS=_gd(x[3],oR,e_,d_)
if(fS){
var cT=_1z(z,79,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[3],106,22)
var hU=_v()
_(xC,hU)
var oV=_oz(z,82,e,s,gg)
var cW=_gd(x[3],oV,e_,d_)
if(cW){
var oX=_1z(z,81,e,s,gg) || {}
var cur_globalf=gg.f
hU.wxXCkey=3
cW(oX,oX,hU,gg)
gg.f=cur_globalf
}
else _w(oV,x[3],107,22)
}
var oD=_v()
_(r,oD)
if(_oz(z,83,e,s,gg)){oD.wxVkey=1
var lY=_v()
_(oD,lY)
var aZ=_oz(z,85,e,s,gg)
var t1=_gd(x[3],aZ,e_,d_)
if(t1){
var e2=_1z(z,84,e,s,gg) || {}
var cur_globalf=gg.f
lY.wxXCkey=3
t1(e2,e2,lY,gg)
gg.f=cur_globalf
}
else _w(aZ,x[3],112,22)
var b3=_v()
_(oD,b3)
var o4=_oz(z,87,e,s,gg)
var x5=_gd(x[3],o4,e_,d_)
if(x5){
var o6=_1z(z,86,e,s,gg) || {}
var cur_globalf=gg.f
b3.wxXCkey=3
x5(o6,o6,b3,gg)
gg.f=cur_globalf
}
else _w(o4,x[3],114,22)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-psgtype--line-select"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-psgtype--line-select'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',89,e,s,gg)
var xC=_n('text')
_rz(z,xC,'class',90,e,s,gg)
var oD=_oz(z,91,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',92,e,s,gg)
var cF=_mz(z,'text',['bindtap',93,'class',1,'data-type',2],[],e,s,gg)
var hG=_oz(z,96,e,s,gg)
_(cF,hG)
_(fE,cF)
var oH=_mz(z,'text',['bindtap',97,'class',1,'data-type',2],[],e,s,gg)
var cI=_oz(z,100,e,s,gg)
_(oH,cI)
_(fE,oH)
var oJ=_mz(z,'text',['bindtap',101,'class',1,'data-type',2],[],e,s,gg)
var lK=_oz(z,104,e,s,gg)
_(oJ,lK)
_(fE,oJ)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-psgtype--line-display"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-psgtype--line-display'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',106,e,s,gg)
var xC=_n('text')
_rz(z,xC,'class',107,e,s,gg)
var oD=_oz(z,108,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',109,e,s,gg)
var cF=_v()
_(fE,cF)
if(_oz(z,110,e,s,gg)){cF.wxVkey=1
var cI=_n('text')
_rz(z,cI,'class',111,e,s,gg)
var oJ=_oz(z,112,e,s,gg)
_(cI,oJ)
_(cF,cI)
}
var hG=_v()
_(fE,hG)
if(_oz(z,113,e,s,gg)){hG.wxVkey=1
var lK=_n('text')
_rz(z,lK,'class',114,e,s,gg)
var aL=_oz(z,115,e,s,gg)
_(lK,aL)
_(hG,lK)
}
var oH=_v()
_(fE,oH)
if(_oz(z,116,e,s,gg)){oH.wxVkey=1
var tM=_n('text')
_rz(z,tM,'class',117,e,s,gg)
var eN=_oz(z,118,e,s,gg)
_(tM,eN)
_(oH,tM)
}
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-psgtype--actionsheet"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-psgtype--actionsheet'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',120,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',121,e,s,gg)
var oD=_oz(z,122,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',123,e,s,gg)
var cF=_v()
_(fE,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_mz(z,'view',['bindtap',125,'class',1,'data-index',2],[],cI,oH,gg)
var tM=_n('text')
_rz(z,tM,'class',128,cI,oH,gg)
_(aL,tM)
var eN=_oz(z,129,cI,oH,gg)
_(aL,eN)
_(oJ,aL)
return oJ
}
cF.wxXCkey=2
_2z(z,124,hG,e,s,gg,cF,'item','index','')
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-psgtype--input"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-psgtype--input'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',131,'class',1],[],e,s,gg)
var xC=_n('text')
_rz(z,xC,'class',133,e,s,gg)
var oD=_oz(z,134,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',135,e,s,gg)
var cF=_oz(z,136,e,s,gg)
_(fE,cF)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-fullname"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-fullname'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',138,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,139,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'view',['bindtap',140,'class',1],[],e,s,gg)
var cF=_oz(z,142,e,s,gg)
_(fE,cF)
var hG=_n('text')
_rz(z,hG,'class',143,e,s,gg)
_(fE,hG)
_(oD,fE)
}
else{oD.wxVkey=2
var oH=_n('view')
_rz(z,oH,'class',144,e,s,gg)
var cI=_oz(z,145,e,s,gg)
_(oH,cI)
var oJ=_n('text')
_rz(z,oJ,'class',146,e,s,gg)
_(oH,oJ)
_(oD,oH)
}
var lK=_n('view')
_rz(z,lK,'class',147,e,s,gg)
var tM=_mz(z,'input',['bindblur',148,'class',1,'placeholder',2,'placeholderClass',3,'style',4,'type',5,'value',6],[],e,s,gg)
_(lK,tM)
var aL=_v()
_(lK,aL)
if(_oz(z,155,e,s,gg)){aL.wxVkey=1
var eN=_mz(z,'view',['bindtap',156,'class',1,'style',2],[],e,s,gg)
var bO=_n('text')
_rz(z,bO,'class',159,e,s,gg)
var oP=_oz(z,160,e,s,gg)
_(bO,oP)
_(eN,bO)
var xQ=_n('text')
_rz(z,xQ,'class',161,e,s,gg)
var oR=_oz(z,162,e,s,gg)
_(xQ,oR)
_(eN,xQ)
_(aL,eN)
}
aL.wxXCkey=1
_(xC,lK)
oD.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,163,e,s,gg)){oB.wxVkey=1
var fS=_n('view')
_rz(z,fS,'class',164,e,s,gg)
var cT=_oz(z,165,e,s,gg)
_(fS,cT)
_(oB,fS)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-enname"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-enname'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oD=_n('view')
_rz(z,oD,'class',167,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,168,e,s,gg)){fE.wxVkey=1
var cF=_mz(z,'view',['bindtap',169,'class',1],[],e,s,gg)
var hG=_oz(z,171,e,s,gg)
_(cF,hG)
var oH=_n('text')
_rz(z,oH,'class',172,e,s,gg)
_(cF,oH)
var cI=_n('view')
_rz(z,cI,'class',173,e,s,gg)
var oJ=_oz(z,174,e,s,gg)
_(cI,oJ)
_(cF,cI)
_(fE,cF)
}
else{fE.wxVkey=2
var lK=_n('view')
_rz(z,lK,'class',175,e,s,gg)
var aL=_oz(z,176,e,s,gg)
_(lK,aL)
var tM=_n('view')
_rz(z,tM,'class',177,e,s,gg)
var eN=_oz(z,178,e,s,gg)
_(tM,eN)
_(lK,tM)
_(fE,lK)
}
var bO=_n('view')
_rz(z,bO,'class',179,e,s,gg)
var xQ=_mz(z,'input',['bindblur',180,'class',1,'placeholder',2,'placeholderClass',3,'style',4,'type',5,'value',6],[],e,s,gg)
_(bO,xQ)
var oP=_v()
_(bO,oP)
if(_oz(z,187,e,s,gg)){oP.wxVkey=1
var oR=_mz(z,'view',['bindtap',188,'class',1,'style',2],[],e,s,gg)
var fS=_n('text')
_rz(z,fS,'class',191,e,s,gg)
var cT=_oz(z,192,e,s,gg)
_(fS,cT)
_(oR,fS)
var hU=_n('text')
_rz(z,hU,'class',193,e,s,gg)
var oV=_oz(z,194,e,s,gg)
_(hU,oV)
_(oR,hU)
_(oP,oR)
}
oP.wxXCkey=1
_(oD,bO)
fE.wxXCkey=1
_(r,oD)
var oB=_v()
_(r,oB)
if(_oz(z,195,e,s,gg)){oB.wxVkey=1
var cW=_n('view')
_rz(z,cW,'class',196,e,s,gg)
var oX=_oz(z,197,e,s,gg)
_(cW,oX)
_(oB,cW)
}
var lY=_n('view')
_rz(z,lY,'class',198,e,s,gg)
var aZ=_v()
_(lY,aZ)
if(_oz(z,199,e,s,gg)){aZ.wxVkey=1
var t1=_mz(z,'view',['bindtap',200,'class',1],[],e,s,gg)
var e2=_oz(z,202,e,s,gg)
_(t1,e2)
var b3=_n('view')
_rz(z,b3,'class',203,e,s,gg)
var o4=_oz(z,204,e,s,gg)
_(b3,o4)
_(t1,b3)
_(aZ,t1)
}
else{aZ.wxVkey=2
var x5=_n('view')
_rz(z,x5,'class',205,e,s,gg)
var o6=_oz(z,206,e,s,gg)
_(x5,o6)
var f7=_n('view')
_rz(z,f7,'class',207,e,s,gg)
var c8=_oz(z,208,e,s,gg)
_(f7,c8)
_(x5,f7)
_(aZ,x5)
}
var h9=_n('view')
_rz(z,h9,'class',209,e,s,gg)
var o0=_mz(z,'input',['bindblur',210,'class',1,'placeholder',2,'placeholderClass',3,'type',4,'value',5],[],e,s,gg)
_(h9,o0)
_(lY,h9)
aZ.wxXCkey=1
_(r,lY)
var xC=_v()
_(r,xC)
if(_oz(z,216,e,s,gg)){xC.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',217,e,s,gg)
var oBB=_oz(z,218,e,s,gg)
_(cAB,oBB)
_(xC,cAB)
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-enname--noswitch"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-enname--noswitch'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oD=_n('view')
_rz(z,oD,'class',220,e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,221,e,s,gg)){fE.wxVkey=1
var cF=_mz(z,'view',['bindtap',222,'class',1],[],e,s,gg)
var hG=_oz(z,224,e,s,gg)
_(cF,hG)
var oH=_n('text')
_rz(z,oH,'class',225,e,s,gg)
_(cF,oH)
var cI=_n('view')
_rz(z,cI,'class',226,e,s,gg)
var oJ=_oz(z,227,e,s,gg)
_(cI,oJ)
_(cF,cI)
_(fE,cF)
}
else{fE.wxVkey=2
var lK=_n('view')
_rz(z,lK,'class',228,e,s,gg)
var aL=_oz(z,229,e,s,gg)
_(lK,aL)
var tM=_n('view')
_rz(z,tM,'class',230,e,s,gg)
var eN=_oz(z,231,e,s,gg)
_(tM,eN)
_(lK,tM)
_(fE,lK)
}
var bO=_n('view')
_rz(z,bO,'class',232,e,s,gg)
var oP=_mz(z,'input',['bindblur',233,'class',1,'placeholder',2,'placeholderClass',3,'type',4,'value',5],[],e,s,gg)
_(bO,oP)
_(oD,bO)
fE.wxXCkey=1
_(r,oD)
var oB=_v()
_(r,oB)
if(_oz(z,239,e,s,gg)){oB.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',240,e,s,gg)
var oR=_oz(z,241,e,s,gg)
_(xQ,oR)
_(oB,xQ)
}
var fS=_n('view')
_rz(z,fS,'class',242,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,243,e,s,gg)){cT.wxVkey=1
var hU=_mz(z,'view',['bindtap',244,'class',1],[],e,s,gg)
var oV=_oz(z,246,e,s,gg)
_(hU,oV)
var cW=_n('view')
_rz(z,cW,'class',247,e,s,gg)
var oX=_oz(z,248,e,s,gg)
_(cW,oX)
_(hU,cW)
_(cT,hU)
}
else{cT.wxVkey=2
var lY=_n('view')
_rz(z,lY,'class',249,e,s,gg)
var aZ=_oz(z,250,e,s,gg)
_(lY,aZ)
var t1=_n('view')
_rz(z,t1,'class',251,e,s,gg)
var e2=_oz(z,252,e,s,gg)
_(t1,e2)
_(lY,t1)
_(cT,lY)
}
var b3=_n('view')
_rz(z,b3,'class',253,e,s,gg)
var o4=_mz(z,'input',['bindblur',254,'class',1,'placeholder',2,'placeholderClass',3,'type',4,'value',5],[],e,s,gg)
_(b3,o4)
_(fS,b3)
cT.wxXCkey=1
_(r,fS)
var xC=_v()
_(r,xC)
if(_oz(z,260,e,s,gg)){xC.wxVkey=1
var x5=_n('view')
_rz(z,x5,'class',261,e,s,gg)
var o6=_oz(z,262,e,s,gg)
_(x5,o6)
_(xC,x5)
}
oB.wxXCkey=1
xC.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-nationality"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-nationality'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var xC=_mz(z,'view',['bindtap',264,'class',1],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',266,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',267,e,s,gg)
var cF=_oz(z,268,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('text')
_rz(z,hG,'class',269,e,s,gg)
var oH=_oz(z,270,e,s,gg)
_(hG,oH)
_(oD,hG)
_(xC,oD)
var cI=_n('text')
_rz(z,cI,'class',271,e,s,gg)
var oJ=_oz(z,272,e,s,gg)
_(cI,oJ)
_(xC,cI)
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,273,e,s,gg)){oB.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',274,e,s,gg)
var aL=_oz(z,275,e,s,gg)
_(lK,aL)
_(oB,lK)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-cardnum"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-cardnum'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',277,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',278,e,s,gg)
var cF=_oz(z,279,e,s,gg)
_(fE,cF)
_(xC,fE)
var hG=_n('view')
_rz(z,hG,'class',280,e,s,gg)
var oH=_mz(z,'input',['bindblur',281,'bindfocus',1,'bindinput',2,'class',3,'placeholder',4,'placeholderClass',5,'type',6,'value',7],[],e,s,gg)
_(hG,oH)
_(xC,hG)
var oD=_v()
_(xC,oD)
if(_oz(z,289,e,s,gg)){oD.wxVkey=1
var cI=_mz(z,'view',['bindtap',290,'class',1],[],e,s,gg)
var oJ=_oz(z,292,e,s,gg)
_(cI,oJ)
_(oD,cI)
}
oD.wxXCkey=1
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,293,e,s,gg)){oB.wxVkey=1
var lK=_n('view')
_rz(z,lK,'class',294,e,s,gg)
var aL=_oz(z,295,e,s,gg)
_(lK,aL)
_(oB,lK)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-mobile"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-mobile'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',297,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',298,e,s,gg)
var fE=_oz(z,299,e,s,gg)
_(oD,fE)
_(oB,oD)
var cF=_n('view')
_rz(z,cF,'style',300,e,s,gg)
var hG=_oz(z,301,e,s,gg)
_(cF,hG)
_(oB,cF)
var oH=_n('view')
_rz(z,oH,'class',302,e,s,gg)
var cI=_mz(z,'input',['bindfocus',303,'bindinput',1,'class',2,'maxlength',3,'placeholder',4,'placeholderClass',5,'type',6,'value',7],[],e,s,gg)
_(oH,cI)
_(oB,oH)
var xC=_v()
_(oB,xC)
if(_oz(z,311,e,s,gg)){xC.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',312,e,s,gg)
var lK=_oz(z,313,e,s,gg)
_(oJ,lK)
_(xC,oJ)
}
xC.wxXCkey=1
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-email"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-email'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',315,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',316,e,s,gg)
var oD=_oz(z,317,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',318,e,s,gg)
var cF=_mz(z,'input',['bindblur',319,'bindfocus',1,'bindinput',2,'class',3,'placeholder',4,'placeholderClass',5,'type',6,'value',7],[],e,s,gg)
_(fE,cF)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-cardtype"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-cardtype'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',328,'class',1],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',330,e,s,gg)
var oD=_oz(z,331,e,s,gg)
_(xC,oD)
_(oB,xC)
var fE=_n('view')
_rz(z,fE,'class',332,e,s,gg)
var cF=_n('text')
_rz(z,cF,'class',333,e,s,gg)
var hG=_oz(z,334,e,s,gg)
_(cF,hG)
_(fE,cF)
_(oB,fE)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-birth"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-birth'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',336,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',337,e,s,gg)
var fE=_oz(z,338,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('view')
_rz(z,cF,'class',339,e,s,gg)
var hG=_mz(z,'picker',['bindchange',340,'end',1,'mode',2,'start',3,'value',4],[],e,s,gg)
var oH=_mz(z,'text',['class',345,'style',1],[],e,s,gg)
var cI=_oz(z,347,e,s,gg)
_(oH,cI)
_(hG,oH)
_(cF,hG)
_(xC,cF)
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,348,e,s,gg)){oB.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',349,e,s,gg)
var lK=_oz(z,350,e,s,gg)
_(oJ,lK)
_(oB,oJ)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["passengerInfoBox-limitDate"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':passengerInfoBox-limitDate'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var xC=_n('view')
_rz(z,xC,'class',352,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',353,e,s,gg)
var fE=_oz(z,354,e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_n('view')
_rz(z,cF,'class',355,e,s,gg)
var hG=_mz(z,'picker',['bindchange',356,'mode',1,'start',2,'value',3],[],e,s,gg)
var oH=_mz(z,'text',['class',360,'style',1],[],e,s,gg)
var cI=_oz(z,362,e,s,gg)
_(oH,cI)
_(hG,oH)
_(cF,hG)
_(xC,cF)
_(r,xC)
var oB=_v()
_(r,oB)
if(_oz(z,363,e,s,gg)){oB.wxVkey=1
var oJ=_n('view')
_rz(z,oJ,'class',364,e,s,gg)
var lK=_oz(z,365,e,s,gg)
_(oJ,lK)
_(oB,oJ)
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["identityName"]=function(e,s,r,gg){
var z=gz$gwx45_4()
var b=x[3]+':identityName'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,367,e,s,gg)){oB.wxVkey=1
var oH=_n('text')
var cI=_oz(z,368,e,s,gg)
_(oH,cI)
_(oB,oH)
}
var xC=_v()
_(r,xC)
if(_oz(z,369,e,s,gg)){xC.wxVkey=1
var oJ=_n('text')
var lK=_oz(z,370,e,s,gg)
_(oJ,lK)
_(xC,oJ)
}
var oD=_v()
_(r,oD)
if(_oz(z,371,e,s,gg)){oD.wxVkey=1
var aL=_n('text')
var tM=_oz(z,372,e,s,gg)
_(aL,tM)
_(oD,aL)
}
var fE=_v()
_(r,fE)
if(_oz(z,373,e,s,gg)){fE.wxVkey=1
var eN=_n('text')
var bO=_oz(z,374,e,s,gg)
_(eN,bO)
_(fE,eN)
}
var cF=_v()
_(r,cF)
if(_oz(z,375,e,s,gg)){cF.wxVkey=1
var oP=_n('text')
var xQ=_oz(z,376,e,s,gg)
_(oP,xQ)
_(cF,oP)
}
var hG=_v()
_(r,hG)
if(_oz(z,377,e,s,gg)){hG.wxVkey=1
var oR=_n('text')
var fS=_oz(z,378,e,s,gg)
_(oR,fS)
_(hG,oR)
}
oB.wxXCkey=1
xC.wxXCkey=1
oD.wxXCkey=1
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m3=function(e,s,r,gg){
var z=gz$gwx45_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["rob-coupon-pop"]=function(e,s,r,gg){
var z=gz$gwx45_5()
var b=x[4]+':rob-coupon-pop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/robCouponPop/robCouponPop.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
_(r,oB)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',3,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',4,e,s,gg)
_(oD,aL)
var tM=_n('view')
_rz(z,tM,'class',5,e,s,gg)
var eN=_oz(z,6,e,s,gg)
_(tM,eN)
_(oD,tM)
var fE=_v()
_(oD,fE)
if(_oz(z,7,e,s,gg)){fE.wxVkey=1
var bO=_n('view')
_rz(z,bO,'class',8,e,s,gg)
var oP=_oz(z,9,e,s,gg)
_(bO,oP)
_(fE,bO)
}
var cF=_v()
_(oD,cF)
if(_oz(z,10,e,s,gg)){cF.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',11,e,s,gg)
var oR=_n('view')
_rz(z,oR,'class',12,e,s,gg)
var fS=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(oR,fS)
var cT=_n('text')
_rz(z,cT,'class',15,e,s,gg)
var hU=_oz(z,16,e,s,gg)
_(cT,hU)
_(oR,cT)
_(xQ,oR)
var oV=_n('view')
_rz(z,oV,'class',17,e,s,gg)
var cW=_mz(z,'image',['class',18,'src',1],[],e,s,gg)
_(oV,cW)
var oX=_n('text')
var lY=_oz(z,20,e,s,gg)
_(oX,lY)
_(oV,oX)
_(xQ,oV)
_(cF,xQ)
}
var hG=_v()
_(oD,hG)
if(_oz(z,21,e,s,gg)){hG.wxVkey=1
var aZ=_n('view')
_rz(z,aZ,'class',22,e,s,gg)
var t1=_oz(z,23,e,s,gg)
_(aZ,t1)
_(hG,aZ)
}
var oH=_v()
_(oD,oH)
if(_oz(z,24,e,s,gg)){oH.wxVkey=1
var e2=_n('view')
_rz(z,e2,'class',25,e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',26,e,s,gg)
var o4=_n('text')
_rz(z,o4,'class',27,e,s,gg)
var x5=_oz(z,28,e,s,gg)
_(o4,x5)
_(b3,o4)
var o6=_n('text')
var f7=_oz(z,29,e,s,gg)
_(o6,f7)
_(b3,o6)
_(e2,b3)
var c8=_n('view')
_rz(z,c8,'class',30,e,s,gg)
_(e2,c8)
var h9=_n('view')
_rz(z,h9,'class',31,e,s,gg)
_(e2,h9)
var o0=_n('view')
_rz(z,o0,'class',32,e,s,gg)
var cAB=_n('view')
_rz(z,cAB,'class',33,e,s,gg)
var oBB=_oz(z,34,e,s,gg)
_(cAB,oBB)
_(o0,cAB)
var lCB=_n('view')
_rz(z,lCB,'class',35,e,s,gg)
var aDB=_oz(z,36,e,s,gg)
_(lCB,aDB)
_(o0,lCB)
_(e2,o0)
_(oH,e2)
}
var cI=_v()
_(oD,cI)
if(_oz(z,37,e,s,gg)){cI.wxVkey=1
var tEB=_mz(z,'button',['bindtap',38,'class',1],[],e,s,gg)
var eFB=_oz(z,40,e,s,gg)
_(tEB,eFB)
_(cI,tEB)
}
var oJ=_v()
_(oD,oJ)
if(_oz(z,41,e,s,gg)){oJ.wxVkey=1
var bGB=_n('view')
_rz(z,bGB,'class',42,e,s,gg)
var oHB=_oz(z,43,e,s,gg)
_(bGB,oHB)
_(oJ,bGB)
}
var lK=_v()
_(oD,lK)
if(_oz(z,44,e,s,gg)){lK.wxVkey=1
var xIB=_mz(z,'button',['bindtap',45,'class',1],[],e,s,gg)
var oJB=_oz(z,47,e,s,gg)
_(xIB,oJB)
_(lK,xIB)
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(xC,oD)
_(r,xC)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx45_5()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[],ic:[]}
d_[x[5]]={}
d_[x[5]]["unlimitQRCode"]=function(e,s,r,gg){
var z=gz$gwx45_6()
var b=x[5]+':unlimitQRCode'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml"],"",1)
if(p_[b]){_wl(b,x[5]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_mz(z,'image',['mode',2,'src',1],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_n('text')
var cF=_oz(z,5,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('text')
_rz(z,hG,'class',6,e,s,gg)
var oH=_oz(z,7,e,s,gg)
_(hG,oH)
_(oD,hG)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m5=function(e,s,r,gg){
var z=gz$gwx45_6()
return r
}
e_[x[5]]={f:m5,j:[],i:[],ti:[],ic:[]}
d_[x[6]]={}
d_[x[6]]["lostUserPop"]=function(e,s,r,gg){
var z=gz$gwx45_7()
var b=x[6]+':lostUserPop'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/robshare/lostUserPop/lostUserPop.wxml"],"",1)
if(p_[b]){_wl(b,x[6]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
_(oB,xC)
}
var oD=_mz(z,'image',['class',4,'mode',1,'src',2,'style',3],[],e,s,gg)
_(r,oD)
var fE=_n('view')
_rz(z,fE,'class',8,e,s,gg)
var hG=_n('view')
_rz(z,hG,'class',9,e,s,gg)
var oH=_n('text')
var cI=_oz(z,10,e,s,gg)
_(oH,cI)
_(hG,oH)
var oJ=_mz(z,'image',['alt',11,'bindtap',1,'data-url',2,'mode',3,'src',4,'style',5],[],e,s,gg)
_(hG,oJ)
_(fE,hG)
var lK=_n('view')
_rz(z,lK,'class',17,e,s,gg)
var aL=_oz(z,18,e,s,gg)
_(lK,aL)
_(fE,lK)
var tM=_n('view')
_rz(z,tM,'class',19,e,s,gg)
var eN=_v()
_(tM,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_n('view')
_rz(z,cT,'class',23,xQ,oP,gg)
var oV=_n('view')
_rz(z,oV,'class',24,xQ,oP,gg)
var oX=_n('text')
_rz(z,oX,'class',25,xQ,oP,gg)
var lY=_oz(z,26,xQ,oP,gg)
_(oX,lY)
_(oV,oX)
var aZ=_oz(z,27,xQ,oP,gg)
_(oV,aZ)
var cW=_v()
_(oV,cW)
if(_oz(z,28,xQ,oP,gg)){cW.wxVkey=1
var t1=_n('view')
_rz(z,t1,'class',29,xQ,oP,gg)
var e2=_oz(z,30,xQ,oP,gg)
_(t1,e2)
_(cW,t1)
}
cW.wxXCkey=1
_(cT,oV)
var b3=_n('view')
_rz(z,b3,'class',31,xQ,oP,gg)
var o4=_n('view')
_rz(z,o4,'class',32,xQ,oP,gg)
var x5=_oz(z,33,xQ,oP,gg)
_(o4,x5)
_(b3,o4)
var o6=_n('view')
_rz(z,o6,'class',34,xQ,oP,gg)
var f7=_oz(z,35,xQ,oP,gg)
_(o6,f7)
_(b3,o6)
_(cT,b3)
var hU=_v()
_(cT,hU)
if(_oz(z,36,xQ,oP,gg)){hU.wxVkey=1
var c8=_n('view')
_rz(z,c8,'class',37,xQ,oP,gg)
var h9=_oz(z,38,xQ,oP,gg)
_(c8,h9)
_(hU,c8)
}
hU.wxXCkey=1
_(oR,cT)
return oR
}
eN.wxXCkey=2
_2z(z,21,bO,e,s,gg,eN,'item','index','index')
_(fE,tM)
var o0=_n('view')
_rz(z,o0,'class',39,e,s,gg)
var cAB=_v()
_(o0,cAB)
if(_oz(z,40,e,s,gg)){cAB.wxVkey=1
var oBB=_n('button')
_rz(z,oBB,'bindtap',41,e,s,gg)
var lCB=_oz(z,42,e,s,gg)
_(oBB,lCB)
_(cAB,oBB)
}
else{cAB.wxVkey=2
var aDB=_n('button')
_rz(z,aDB,'bindtap',43,e,s,gg)
var tEB=_oz(z,44,e,s,gg)
_(aDB,tEB)
_(cAB,aDB)
}
var eFB=_n('text')
_rz(z,eFB,'class',45,e,s,gg)
var bGB=_oz(z,46,e,s,gg)
_(eFB,bGB)
_(o0,eFB)
cAB.wxXCkey=1
_(fE,o0)
var oHB=_mz(z,'text',['bindtap',47,'class',1],[],e,s,gg)
_(fE,oHB)
var cF=_v()
_(fE,cF)
if(_oz(z,49,e,s,gg)){cF.wxVkey=1
var xIB=_mz(z,'view',['class',50,'style',1],[],e,s,gg)
var oJB=_mz(z,'image',['mode',52,'src',1],[],e,s,gg)
_(xIB,oJB)
var fKB=_n('text')
var cLB=_oz(z,54,e,s,gg)
_(fKB,cLB)
_(xIB,fKB)
_(cF,xIB)
}
cF.wxXCkey=1
_(r,fE)
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m6=function(e,s,r,gg){
var z=gz$gwx45_7()
return r
}
e_[x[6]]={f:m6,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/NewCustomerRight/newGuest.templates.wxml'] = [$gwx45, './pages/train/common/components/NewCustomerRight/newGuest.templates.wxml'];else __wxAppCode__['pages/train/common/components/NewCustomerRight/newGuest.templates.wxml'] = $gwx45( './pages/train/common/components/NewCustomerRight/newGuest.templates.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/StudentCard/studentcard.wxml'] = [$gwx45, './pages/train/common/components/StudentCard/studentcard.wxml'];else __wxAppCode__['pages/train/common/components/StudentCard/studentcard.wxml'] = $gwx45( './pages/train/common/components/StudentCard/studentcard.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/favoriteModal/favoriteModal.wxml'] = [$gwx45, './pages/train/common/components/favoriteModal/favoriteModal.wxml'];else __wxAppCode__['pages/train/common/components/favoriteModal/favoriteModal.wxml'] = $gwx45( './pages/train/common/components/favoriteModal/favoriteModal.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml'] = [$gwx45, './pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml'];else __wxAppCode__['pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml'] = $gwx45( './pages/train/common/components/passengerInfoBox/passengerInfoBox.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/robCouponPop/robCouponPop.wxml'] = [$gwx45, './pages/train/common/components/robCouponPop/robCouponPop.wxml'];else __wxAppCode__['pages/train/common/components/robCouponPop/robCouponPop.wxml'] = $gwx45( './pages/train/common/components/robCouponPop/robCouponPop.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45, './pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45( './pages/train/common/components/unlimitQRCode/unlimitQRCode.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/robshare/lostUserPop/lostUserPop.wxml'] = [$gwx45, './pages/train/robshare/lostUserPop/lostUserPop.wxml'];else __wxAppCode__['pages/train/robshare/lostUserPop/lostUserPop.wxml'] = $gwx45( './pages/train/robshare/lostUserPop/lostUserPop.wxml' );
	__wxCodeSpace__.batchAddCompiledScripts(function(R,D,Q,gdc){});__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'pages/train/common/components/NewCustomerRight/newGuest.templates':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["new-guest-panel"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,c,e=(C,T)=>{C?T("\n            限时免费领\n        "):T()},d=(C,T,E)=>{if(c===1){E("button",{},(N,C)=>{if(C)L(N,"btn-get");if(C)O(N,"bindtap","onClickReceiveNewGuestBtn")},e)}},g=(C,T)=>{C||K||Z(U.data,"OriginPrice")?T(Y(X(D.data).OriginPrice)):T()},h=(C)=>{},i,k=(C)=>{},j=(C,T,E)=>{if(i===1){E("view",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","onClickGoNewGuestRule")},k)}},f=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},g);E("image",{},(N,C)=>{if(C||K||Z(U.data,"TitleUrl"))O(N,"src",X(D.data).TitleUrl)},h);i=X(D.data).JumpUrl?1:0;B(i,j)},m=(C,n,o,p,q,r,T,E)=>{var t=(C)=>{},u=(C,T)=>{C||K||Z(p,"Name")?T(Y(X(n).Name)):T()},v=(C,T)=>{C||K||Z(p,"Desc")?T(Y(X(n).Desc)):T()},s=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||Z(p,"IconUrl"))O(N,"src",X(n).IconUrl)},t);E("view",{},(N,C)=>{if(C)L(N,"title")},u);E("view",{},(N,C)=>{if(C)L(N,"desc")},v)};E("view",{},(N,C)=>{if(C)L(N,"item")},s)},l=(C,T,E,B,F)=>{F(X(D.data).RightList,null,U?Z(U.data,"RightList"):undefined,[0,"data","RightList"],m)},b=(C,T,E,B)=>{c=X(D.data).needShow?1:0;B(c,d);E("view",{},(N,C)=>{if(C)L(N,"tit")},f);E("view",{},(N,C)=>{if(C)L(N,"list")},l)},a=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(D.data).IsHaveRights;if(C||K||!!(Z(U.data,"IsHaveRights")||($A?undefined:undefined))||undefined)L(N,"new-guest-panel'"+Y($A?"":"no-rights"))},b)};;return {C:a,B:A}};H["coupon-guide-app"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,c=(C,T)=>{C?T("\n        去领取\n    "):T()},e=(C,T)=>{C||K||Z(U.data,"Price")?T(Y(X(D.data).Price)):T()},f=(C)=>{},g,i=(C)=>{},h=(C,T,E)=>{if(g===1){E("view",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","gotoOtherPage");if(C||K||Z(U.data,"RuleUrl"))R.d(N,"url",X(D.data).RuleUrl)},i)}},d=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},e);E("image",{},(N,C)=>{if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/app-maipiao/12.14/APPdaoliu/wenan_home.png")},f);g=X(D.data).RuleUrl?1:0;B(g,h)},k=(C,l,m,n,o,p,T,E)=>{var r=(C)=>{},s=(C,T)=>{C||K||Z(n,"Title")?T(Y(X(l).Title)):T()},t=(C,T)=>{C||K||Z(n,"SubTitle")?T(Y(X(l).SubTitle)):T()},q=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||Z(n,"ImgUrl"))O(N,"src",X(l).ImgUrl)},r);E("view",{},(N,C)=>{if(C)L(N,"title")},s);E("view",{},(N,C)=>{if(C)L(N,"desc")},t)};E("view",{},(N,C)=>{if(C)L(N,"item")},q)},j=(C,T,E,B,F)=>{F(X(D.data).EntranceGiftList,"ImgUrl",U?Z(U.data,"EntranceGiftList"):undefined,[0,"data","EntranceGiftList"],k)},b=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-get");if(C)O(N,"bindtap","gotoOtherPage");if(C||K||Z(U.data,"ButtonUrl"))R.d(N,"url",X(D.data).ButtonUrl);if(C)R.d(N,"source","banner")},c);E("view",{},(N,C)=>{if(C)L(N,"tit")},d);E("view",{},(N,C)=>{if(C)L(N,"list")},j)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"coupon-guide-app")},b)};;return {C:a,B:A}};H["new-guest-panel-mini"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,d=(C)=>{},e=(C,T)=>{C||K||Z(U.data,"price")?T(Y(X(D.data).price)):T()},f=(C)=>{},c=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img1");if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/wenan-liebiao1.png")},d);E("text",{},(N,C)=>{if(C)L(N,"price number-zx2")},e);E("image",{},(N,C)=>{if(C)L(N,"img2");if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/wenan-liebiao2.png")},f)},h=(C,i,j,k,l,m,T,E)=>{var n=(C,T)=>{C||K||Z(k,"content")?T(Y(X(i).content)):T()};E("view",{},(N,C)=>{if(C)L(N,"tag")},n)},g=(C,T,E,B,F)=>{F(X(D.data).descList,null,U?Z(U.data,"descList"):undefined,[0,"data","descList"],h)},i=(C,T)=>{C?T("查看"):T()},b=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},c);E("view",{},(N,C)=>{if(C)L(N,"list")},g);E("view",{},(N,C)=>{if(C)L(N,"check");if(C)O(N,"bindtap","onClickOpenNewGuestPop")},i)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"new-guest-panel-mini");if(C||K||!!Z(U.data,"bgImg")||undefined)R.y(N,"background-image: url('"+Y(X(D.data).bgImg)+"');")},b)};;return {C:a,B:A}};H["new-guest-slideup"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},d=(C)=>{},f=(C,T)=>{C||K||Z(U.data,"OriginPrice")?T(Y(X(D.data).OriginPrice)):T()},g=(C)=>{},e=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"p")},f);E("image",{},(N,C)=>{if(C||K||Z(U.data,"TitleUrl"))O(N,"src",X(D.data).TitleUrl)},g)},h=(C,T)=>{C||K||Z(U.data,"ExpireTimeDesc")?T(Y(X(D.data).ExpireTimeDesc)):T()},i,l=(C,m,n,o,p,q,T,E)=>{var t=(C,T)=>{C||K||Z(o,"Price")?T(Y(X(m).Price)):T()},s=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"amount")},t);C?T("元\n                "):T()},v=(C,T)=>{C||K||Z(o,"Name")?T(Y(X(m).Name)):T()},w=(C,T)=>{C||K||Z(o,"Desc")?T(Y(X(m).Desc)):T()},u=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},v);E("view",{},(N,C)=>{if(C)L(N,"desc")},w)},r=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"left")},s);E("view",{},(N,C)=>{if(C)L(N,"cont")},u)};E("view",{},(N,C)=>{if(C)L(N,"return-cash-card")},r)},k=(C,T,E,B,F)=>{F(X(D.data).RightListType2,null,U?Z(U.data,"RightListType2"):undefined,[0,"data","RightListType2"],l)},j=(C,T,E)=>{if(i===1){E("view",{},(N,C)=>{if(C)L(N,"return-cash-card-box")},k)}},n=(C,T)=>{C||K||!!Z(Z(U.data,"RightListType1"),"length")||undefined?T(Y("另享"+Y(X(X(D.data).RightListType1).length)+"项免费权益")):T()},p=(C,q,r,s,t,u,T,E)=>{var w=(C)=>{},y=(C,T)=>{C||K||Z(s,"Name")?T(Y(X(q).Name)):T()},z=(C,T)=>{C||K||Z(s,"Desc")?T(Y(X(q).Desc)):T()},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},y);E("view",{},(N,C)=>{if(C)L(N,"desc")},z)},B0=(C,T)=>{C?T("价值"):T()},C0=(C,T)=>{C||K||!!Z(s,"Price")||undefined?T(Y(Y(X(q).Price)+"元")):T()},A0=(C,T,E)=>{E("text",{},(N,C)=>{},B0);E("text",{},(N,C)=>{},C0)},v=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||Z(s,"IconUrl"))O(N,"src",X(q).IconUrl)},w);E("view",{},(N,C)=>{if(C)L(N,"cont")},x);E("view",{},(N,C)=>{if(C)L(N,"value")},A0)};E("view",{},(N,C)=>{if(C)L(N,"item")},v)},o=(C,T,E,B,F)=>{F(X(D.data).RightListType1,null,U?Z(U.data,"RightListType1"):undefined,[0,"data","RightListType1"],p)},m=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"sub")},n);E("view",{},(N,C)=>{if(C)L(N,"list")},o)},c=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"ifont-closed-line");if(C)O(N,"bindtap","hideBackDrop")},d);E("view",{},(N,C)=>{if(C)L(N,"tit")},e);E("view",{},(N,C)=>{if(C)L(N,"expire")},h);i=X(X(D.data).RightListType2).length>0?1:0;B(i,j);E("view",{},(N,C)=>{if(C)L(N,"box")},m)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"backmask active");if(C)O(N,"bindtap","hideBackDrop")},b);E("view",{},(N,C)=>{if(C)L(N,"new-guest-slideup")},c)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/common/components/StudentCard/studentcard':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["student-card"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,e=(C,T)=>{var $A=X(D.studentCardInfo).IsReceived;C||K||!!Z(U.studentCardInfo,"IsReceived")||($A?undefined:undefined)?T(Y($A?"去查看":"学生免费领")):T()},d=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-go");if(C)O(N,"bindtap","toStudentCardPage");var $A=D.from=="robshare";if(C||K||!!U.from||($A?undefined:undefined))R.d(N,"ubtKey",$A?"train_grab_hpstudent":"train_inquire_hpstudent");var $B=X(D.studentCardInfo).IsReceived;if(C||K||!!Z(U.studentCardInfo,"IsReceived")||($B?Z(U.studentCardInfo,"CardDetailUrl"):Z(U.studentCardInfo,"ReceiveCardUrl")))R.d(N,"url",$B?X(D.studentCardInfo).CardDetailUrl:X(D.studentCardInfo).ReceiveCardUrl)},e)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"banner-jinli")},d)}},a=(C,T,E,B)=>{b=X(D.studentCardInfo).IsReceived||X(D.studentCardInfo).IsCanReceive?1:0;B(b,c)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/common/components/favoriteModal/favoriteModal':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["favoriteModal"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},e=(C)=>{},f=(C,T)=>{C?T("添加到我的小程序"):T()},d=(C,T,E)=>{E("icon",{},(N,C)=>{if(C)L(N,"add-arr")},e);E("view",{},(N,C)=>{if(C)L(N,"txt")},f)},i=(C)=>{},h=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},i)},g=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-collect-f")},h)},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"add-top")},d);E("view",{},(N,C)=>{if(C)L(N,"pop-mid-bd-f")},g)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"backmask active");if(C)O(N,"bindtap","hideBackDrop");if(C)O(N,"catchtouchmove","preventBackMove")},b);E("view",{},(N,C)=>{if(C)L(N,"pop-add-tips");if(C)O(N,"bindtap","hideBackDrop")},c)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/common/components/robCouponPop/robCouponPop':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["rob-coupon-pop"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b=(C)=>{},e=(C)=>{},f=(C,T)=>{C||K||Z(U.taskRwardInfo,"Title")?T(Y(X(D.taskRwardInfo).Title)):T()},g,i=(C,T)=>{C||K||!!Z(U.taskRwardInfo,"Content")||undefined?T(Y("\n        "+Y(X(D.taskRwardInfo).Content)+"\n      ")):T()},h=(C,T,E)=>{if(g===1){E("view",{},(N,C)=>{if(C)L(N,"task-reward-tip")},i)}},j,n=(C)=>{},o=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"TrainRewardInfoList"),$A),"Content")?T(Y(X(X(X(D.taskRwardInfo).TrainRewardInfoList)[$A]).Content)):T()},m=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"kuaisu");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_sudu.png")},n);E("text",{},(N,C)=>{if(C)L(N,"speed")},o)},q=(C)=>{},r=(C,T)=>{var $A=1;C||K||Z(Z(Z(U.taskRwardInfo,"TrainRewardInfoList"),$A),"Content")?T(Y(X(X(X(D.taskRwardInfo).TrainRewardInfoList)[$A]).Content)):T()},p=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"sheng");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_yuan.png")},q);E("text",{},(N,C)=>{},r)},l=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tag-container tag-left")},m);E("view",{},(N,C)=>{if(C)L(N,"tag-container tag-right")},p)},k=(C,T,E)=>{if(j===1){E("view",{},(N,C)=>{if(C)L(N,"task-reward-tags")},l)}},s,u=(C,T)=>{C||K||!!Z(U.taskRwardInfo,"SubTitle")||undefined?T(Y("\n        "+Y(X(D.taskRwardInfo).SubTitle)+"\n      ")):T()},t=(C,T,E)=>{if(s===1){E("view",{},(N,C)=>{if(C)L(N,"task-reward-tip")},u)}},v,z=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"CouponList"),$A),"Amount")?T(Y(X(X(X(D.taskRwardInfo).CouponList)[$A]).Amount)):T()},A0=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"CouponList"),$A),"Unit")?T(Y(X(X(X(D.taskRwardInfo).CouponList)[$A]).Unit)):T()},y=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"discount")},z);E("text",{},(N,C)=>{},A0)},B0=(C)=>{},C0=(C)=>{},E0=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"CouponList"),$A),"Title")?T(Y(X(X(X(D.taskRwardInfo).CouponList)[$A]).Title)):T()},F0=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.taskRwardInfo,"CouponList"),$A),"SubTitle")?T(Y(X(X(X(D.taskRwardInfo).CouponList)[$A]).SubTitle)):T()},D0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ticket-title")},E0);E("view",{},(N,C)=>{if(C)L(N,"ticket-desc")},F0)},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ticket-left")},y);E("view",{},(N,C)=>{if(C)L(N,"ticket-stick")},B0);E("view",{},(N,C)=>{if(C)L(N,"ticket-right")},C0);E("view",{},(N,C)=>{if(C)L(N,"ticket-info")},D0)},w=(C,T,E)=>{if(v===1){E("view",{},(N,C)=>{if(C)L(N,"task-reward-ticket")},x)}},G0,I0=(C,T)=>{C?T("\n        立即浏览\n      "):T()},H0=(C,T,E)=>{if(G0===1){E("button",{},(N,C)=>{if(C)L(N,"task-reward-btn");if(C)O(N,"bindtap","onClickGoToTaskPage")},I0)}},J0,L0=(C,T)=>{C||K||!!U.taskCountDownText||undefined?T(Y("\n        "+Y(D.taskCountDownText)+"\n      ")):T()},K0=(C,T,E)=>{if(J0===1){E("view",{},(N,C)=>{if(C)L(N,"countdown")},L0)}},M0,O0=(C,T)=>{C?T("\n        我知道了\n      "):T()},N0=(C,T,E)=>{if(M0===1){E("button",{},(N,C)=>{if(C)L(N,"task-reward-btn");if(C)O(N,"bindtap","onClickHideTaskPop")},O0)}},d=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"task-reward-background")},e);E("view",{},(N,C)=>{if(C)L(N,"task-reward-title")},f);g=D.showMask==="assistTaskSucceed"?1:0;B(g,h);j=D.showMask==="assistTaskSucceed"?1:0;B(j,k);s=D.showMask==="assistTaskReceived"?1:0;B(s,t);v=D.showMask==="assistTaskReceived"?1:0;B(v,w);G0=D.showMask==="assistTaskReceived"?1:0;B(G0,H0);J0=D.showMask==="assistTaskReceived"?1:0;B(J0,K0);M0=D.showMask==="assistTaskSucceed"?1:0;B(M0,N0)},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box")},d)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"rob-pop-shadow")},b);E("view",{},(N,C)=>{var $A=D.showMask==="assistTaskSucceed";if(C||K||!!U.showMask||($A?undefined:undefined))L(N,$A?"task-reward-pop":"task-reward-pop task-receive-pop")},c)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/lostUserPop/lostUserPop':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H["lostUserPop"]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,c,e=(C)=>{},d=(C,T,E)=>{if(c===1){E("view",{},(N,C)=>{if(C)L(N,"backmask active");if(C)O(N,"bindtap","hideBackDrop")},e)}},f=(C)=>{},i=(C,T)=>{C||K||Z(U.lostUserPopDetail,"AlertTitle")?T(Y(X(D.lostUserPopDetail).AlertTitle)):T()},j=(C)=>{},h=(C,T,E)=>{E("text",{},(N,C)=>{},i);E("image",{},(N,C)=>{if(C)R.y(N,"height:29rpx;width:29rpx");if(C)O(N,"bindtap","onClickLostUserRuleBtn");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/wenhao.png");if(C)O(N,"alt","");if(C)O(N,"mode","aspectFit");if(C||K||!!(Z(U.lostUserPopDetail,"RuleUrl")||Z(U.lostUserSwiperDetail,"RuleUrl"))||undefined)R.d(N,"url",X(D.lostUserPopDetail).RuleUrl||X(D.lostUserSwiperDetail).RuleUrl)},j)},k=(C,T)=>{C||K||Z(U.lostUserPopDetail,"AlertSubTitle")?T(Y(X(D.lostUserPopDetail).AlertSubTitle)):T()},m=(C,n,o,p,q,r,T,E)=>{var u=(C,T)=>{C||K||Z(p,"Price")?T(Y(X(n).Price)):T()},v,x=(C,T)=>{C||K||Z(p,"Tag")?T(Y(X(n).Tag)):T()},w=(C,T,E)=>{if(v===1){E("view",{},(N,C)=>{if(C)L(N,"tag")},x)}},t=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"num")},u);C||K||!!Z(p,"Unit")||undefined?T(Y("\n                        "+Y(X(n).Unit)+"\n                        ")):T();v=X(n).Tag?1:0;B(v,w)},z=(C,T)=>{C||K||Z(p,"Title")?T(Y(X(n).Title)):T()},A0=(C,T)=>{C||K||Z(p,"SubTitle")?T(Y(X(n).SubTitle)):T()},y=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"coupon-title")},z);E("view",{},(N,C)=>{if(C)L(N,"coupon-desc")},A0)},B0,D0=(C,T)=>{C?T("已领取"):T()},C0=(C,T,E)=>{if(B0===1){E("view",{},(N,C)=>{if(C)L(N,"receive-tag")},D0)}},s=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"coupon-left")},t);E("view",{},(N,C)=>{if(C)L(N,"coupon-right")},y);B0=X(n).IsSend?1:0;B(B0,C0)};E("view",{},(N,C)=>{if(C)L(N,"coupon-container")},s)},l=(C,T,E,B,F)=>{F(X(D.lostUserPopDetail).AlertGiftList||[],"index",U?!!(Z(U.lostUserPopDetail,"AlertGiftList")||Q.a([]))||undefined:undefined,null,m)},o,q=(C,T)=>{C?T("\n                    知道了\n                "):T()},r=(C,T)=>{C?T("知道了"):T()},p=(C,T,E)=>{if(o===1){E("button",{},(N,C)=>{if(C)O(N,"bindtap","onClickLosrUserSubscribeBtn")},q)}else{E("button",{},(N,C)=>{if(C)O(N,"bindtap","hideBackDrop")},r)}},s=(C,T)=>{C||K||Z(U.lostUserPopDetail,"AlertTip")?T(Y(X(D.lostUserPopDetail).AlertTip)):T()},n=(C,T,E,B)=>{o=D.lostUserPopType==="index"?1:0;B(o,p);E("text",{},(N,C)=>{if(C)L(N,"tips")},s)},t=(C)=>{},u,x=(C)=>{},y=(C,T)=>{C||K||!!U.GrabAccelNumber||undefined?T(Y("您的好友已获得"+Y(D.GrabAccelNumber)+"个助力包")):T()},w=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/pop/%E6%96%87%E6%A1%882.png")},x);E("text",{},(N,C)=>{},y)},v=(C,T,E)=>{if(u===1){E("view",{},(N,C)=>{if(C)L(N,"assist-info");if(C)R.y(N,"top: -60rpx;width:100%")},w)}},g=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},h);E("view",{},(N,C)=>{var $A=D.lostUserPopType==="index";if(C||K||!!(U.lostUserPopType||($A?undefined:undefined))||undefined)L(N,"subtitle "+Y($A?"":"hidden"))},k);E("view",{},(N,C)=>{if(C)L(N,"coupon-list")},l);E("view",{},(N,C)=>{if(C)L(N,"pop-botm")},n);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackDrop")},t);u=D.lostUserPopType!=="index"?1:0;B(u,v)},b=(C,T,E,B)=>{c=D.lostUserPopType==="index"?1:0;B(c,d);E("image",{},(N,C)=>{if(C)L(N,"coin-decoration");var $A=D.lostUserPopType==="index";if(C||K||!!(U.lostUserPopType||($A?undefined:undefined))||undefined)R.y(N,"width:100%;top:"+Y($A?"19%":"233rpx"));if(C)O(N,"mode","widthFix");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/jinbi@3x.png")},f);E("view",{},(N,C)=>{if(C)L(N,"pop-lost-sec")},g)},a=(C,T,E,B,F,S,J)=>{J(b)};;return {C:a,B:A}};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,a=(C)=>{};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});;var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){var BASE_DEVICE_WIDTH = 750;
var isIOS=navigator.userAgent.match("iPhone");
var deviceWidth = window.screen.width || 375;
var deviceDPR = window.devicePixelRatio || 2;
var checkDeviceWidth = window.__checkDeviceWidth__ || function() {
var newDeviceWidth = window.screen.width || 375
var newDeviceDPR = window.devicePixelRatio || 2
var newDeviceHeight = window.screen.height || 375
if (window.screen.orientation && /^landscape/.test(window.screen.orientation.type || '')) newDeviceWidth = newDeviceHeight
if (newDeviceWidth !== deviceWidth || newDeviceDPR !== deviceDPR) {
deviceWidth = newDeviceWidth
deviceDPR = newDeviceDPR
}
}
checkDeviceWidth()
var eps = 1e-4;
var transformRPX = window.__transformRpx__ || function(number, newDeviceWidth) {
if ( number === 0 ) return 0;
number = number / BASE_DEVICE_WIDTH * ( newDeviceWidth || deviceWidth );
number = Math.floor(number + eps);
if (number === 0) {
if (deviceDPR === 1 || !isIOS) {
return 1;
} else {
return 0.5;
}
}
return number;
}
window.__rpxRecalculatingFuncs__ = window.__rpxRecalculatingFuncs__ || [];
var __COMMON_STYLESHEETS__ = __COMMON_STYLESHEETS__||{}
if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/awakeMidPage/awakeMidPage.wxss'))__COMMON_STYLESHEETS__['./pages/train/awakeMidPage/awakeMidPage.wxss']=["wx-button::after{display:none}\n.",[1],"share-page,body{background-color:#f6f8fa;height:100%;width:100%}\n.",[1],"btn-box{text-align:center}\n.",[1],"btn-spring{background:linear-gradient(90deg,#00a7fa,#0076f5);border-radius:",[0,12],";color:#fff;display:inline-block;font-size:",[0,34],";height:",[0,88],";line-height:",[0,88],";margin:",[0,56]," 0 0;width:",[0,562],"}\n.",[1],"btn-spring::after{border:0}\n.",[1],"btn-box wx-image{height:",[0,280],";margin-top:",[0,140],";width:",[0,280],"}\n.",[1],"btn-title{color:#333;font-size:",[0,40],";font-weight:600;line-height:",[0,40],";margin-top:",[0,20],"}\n.",[1],"btn-subtitle{color:#999;font-size:",[0,30],";font-weight:400;line-height:",[0,30],";margin-top:",[0,16],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/components/NewCustomerRight/newCustomerPop.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/components/NewCustomerRight/newCustomerPop.wxss']=[[2,"./pages/train/common/repeatCss/indexFanxianRobshare.wxss"],[2,"./pages/train/common/repeatCss/fanxianNewCustomerPop.wxss"],[2,"./pages/train/common/repeatCss/couponGuideApp.wxss"],".",[1],"pop-xinke-bag{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/hb-weikai.png) no-repeat;background-size:contain;box-sizing:border-box;height:",[0,950],";left:50%;padding-top:",[0,165],";position:fixed;text-align:center;top:50%;transform:translate(-50%,-50%);width:100%;z-index:3002}\n.",[1],"pop-xinke-bag .",[1],"ifont-closed-line{color:#fdb3b3;display:none;font-size:",[0,28],";position:absolute;right:",[0,104],";top:",[0,45],"}\n.",[1],"pop-xinke-bag .",[1],"tit{color:#fff7c0;font-size:",[0,40],";font-weight:600}\n.",[1],"pop-xinke-bag .",[1],"price{color:#fff7c0;font-size:",[0,160],";font-weight:400;font-weight:600}\n.",[1],"pop-xinke-bag .",[1],"price wx-text{font-size:",[0,60],"}\n.",[1],"pop-xinke-bag wx-button{background:none;background-size:contain;border-radius:50%;height:",[0,320],";width:",[0,320],"}\n.",[1],"pop-xinke-bag .",[1],"ifont-closed{bottom:",[0,0],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-xinke-tequan{background:url(https://images3.c-ctrip.com/train/2021/xiaochengxu/V8.45/img_120hb_2@3x.png) no-repeat;background-size:cover}\n.",[1],"pop-xinke-tequan .",[1],"btn-submit{background-repeat:no-repeat;background:url(https://images3.c-ctrip.com/train/2021/xiaochengxu/V8.45/%E6%8C%89%E9%92%AE@3x.png);background-size:cover;color:#a72f18;font-size:",[0,36],";font-weight:600;height:",[0,200],";line-height:",[0,200],";margin:0 auto;width:",[0,550],"}\n.",[1],"pop-xinke-tequan .",[1],"dialog-hd{display:flex;left:",[0,60],";position:absolute;top:",[0,-136],"}\n.",[1],"pop-xinke-tequan .",[1],"dialog-hd .",[1],"avatar{border:2px solid #fff;border-radius:50%;height:",[0,88],";width:",[0,88],"}\n.",[1],"pop-xinke-tequan .",[1],"dialog-hd .",[1],"txt{background:url(\x22https://images3.c-ctrip.com/train/dulujie/bg_dialog1@3x.png\x22) no-repeat;background-size:100% 100%;color:#9a9ad0;font-size:",[0,28],";height:",[0,88],";line-height:",[0,88],";margin-left:",[0,16],";text-align:center;width:",[0,436],"}\n.",[1],"pop-new-guest-activity-coupon .",[1],"ifont-closed{bottom:",[0,-100],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-new-guest-activity-coupon{left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:100%;z-index:1000}\n.",[1],"pop-new-guest-activity-coupon .",[1],"new-guest-bd-coupon{height:",[0,674],";margin:0 auto;position:relative;width:",[0,566],"}\n.",[1],"pop-new-guest-activity-coupon .",[1],"new-guest-bd-top{background:url(\x22https://images3.c-ctrip.com/train/2022/app/8.50/zengzhang/xinke/hb-di@3x.png\x22)no-repeat;background-size:cover;height:",[0,562],";width:",[0,566],"}\n.",[1],"pop-new-guest-activity-coupon .",[1],"new-guest-bd-botm{background:url(\x22https://images3.c-ctrip.com/train/2022/app/8.50/zengzhang/xinke/hb-wai@3x.png\x22)no-repeat;background-size:contain;bottom:",[0,-39],";height:",[0,350],";position:absolute;width:",[0,566],"}\n.",[1],"pop-new-guest-activity-coupon .",[1],"new-guest-decoration-left{background:url(https://images3.c-ctrip.com/train/2022/app/8.50/zengzhang/xinke/jinbi-zuo@3x.png)no-repeat;background-size:cover;height:",[0,700],";left:0;position:absolute;top:",[0,1],";width:",[0,192],"}\n.",[1],"pop-new-guest-activity-coupon .",[1],"new-guest-decoration-right{background:url(https://images3.c-ctrip.com/train/2022/app/8.50/zengzhang/xinke/jinbi-you@3x.png)no-repeat;background-size:contain;height:",[0,700],";position:absolute;right:",[0,-8],";top:",[0,31],";width:",[0,192],"}\n.",[1],"pop-new-guest-activity-coupon .",[1],"btn-submit{background-repeat:no-repeat;background:url(https://images3.c-ctrip.com/train/2021/xiaochengxu/V8.45/%E6%8C%89%E9%92%AE@3x.png);background-size:cover;color:#a72f18;font-size:",[0,36],";font-weight:600;height:",[0,200],";line-height:",[0,200],";margin:0 auto;position:relative;top:",[0,80],";width:",[0,550],"}\n.",[1],"pop-new-guest-activity-coupon .",[1],"new-guest-bd-top-title{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:500;padding:",[0,40]," 0 ",[0,8],";text-align:center}\n.",[1],"pop-result-normal-container{align-items:center;background:url(https://images3.c-ctrip.com/train/2022/app/8.49/kanjia/quan-1@3x.png) no-repeat;background-size:cover;display:flex;height:",[0,152],";justify-content:flex-start;margin:",[0,12]," auto;position:relative;width:",[0,498],"}\n.",[1],"pop-result-normal-container .",[1],"price{color:#f70;font-family:PingFangSC-Semibold;font-size:",[0,56],";font-weight:600;letter-spacing:0;line-height:",[0,66],";margin-left:",[0,40],"}\n.",[1],"pop-result-normal-container .",[1],"split-line{background:#ffdcbf;height:56px;left:",[0,148],";position:absolute;width:1px}\n.",[1],"pop-result-normal-container .",[1],"tag{background:#f70;border-radius:0 10px 0 10px;color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,20],";font-weight:600;height:",[0,34],";line-height:",[0,34],";position:absolute;right:0;text-align:center;top:0;width:",[0,100],"}\n.",[1],"pop-result-normal-container .",[1],"price::before{color:#f70;content:\x22\\00A5\x22;font-family:PingFangSC-Medium;font-size:",[0,34],";height:21px;line-height:",[0,42],";margin-right:",[0,4],"}\n.",[1],"pop-result-normal-container .",[1],"reward-info{margin-left:",[0,180],";position:absolute}\n.",[1],"pop-result-normal-container .",[1],"pop-result-bd-ticket{align-items:center;display:flex;margin-top:",[0,-5],"}\n.",[1],"pop-result-normal-container .",[1],"reward-info-name{color:#f70;font-family:PingFangSC-Medium;font-size:",[0,30],";font-weight:500;letter-spacing:0;line-height:",[0,38],";text-align:left}\n.",[1],"pop-result-normal-container .",[1],"reward-info-tips{color:#f70;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;line-height:",[0,32],";text-align:left}\n.",[1],"pop-result-normal-container.",[1],"new-user-type .",[1],"price,.",[1],"pop-result-normal-container.",[1],"new-user-type .",[1],"price::before,.",[1],"pop-result-normal-container.",[1],"new-user-type .",[1],"reward-info-name,.",[1],"pop-result-normal-container.",[1],"new-user-type .",[1],"reward-info-tips{color:#ff5a75}\n.",[1],"pop-result-normal-container.",[1],"new-user-type .",[1],"split-line{background-color:#f8d6e1}\n.",[1],"pop-result-normal-container.",[1],"new-user-type .",[1],"invite-btn{background:#ff7742;border-radius:15px;box-shadow:inset 0 0 7px 0 #ff16c9;color:#fff;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;letter-spacing:-.08px;line-height:",[0,34],";padding:",[0,14]," ",[0,28],";position:absolute;right:",[0,16],"}\n.",[1],"pop-result-normal-container.",[1],"new-user-type{background:url(https://images3.c-ctrip.com/train/2022/app/8.49/kanjia/quan-2@3x.png) no-repeat;background-size:contain}\n.",[1],"pop-xinke-bag .",[1],"wecom-guest-title{left:50%;position:absolute;top:",[0,-38],";transform:translateX(-50%);width:",[0,440],"}\n.",[1],"new-guest-panel{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/BG.png) no-repeat;background-size:100% 100%;border-radius:",[0,16],";box-shadow:inset 0 0 15px 0 hsla(0,100%,87%,.3);box-sizing:border-box;margin:",[0,16],";padding:",[0,16]," 0 ",[0,8],";position:relative}\n.",[1],"new-guest-panel::before{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/yilingqu.png) no-repeat;background-size:100% 100%;content:\x22\x22;height:",[0,104],";position:absolute;right:0;top:0;width:",[0,104],"}\n.",[1],"new-guest-panel.",[1],"no-rights::before{content:none}\n.",[1],"coupon-guide-app{background:url(https://images3.c-ctrip.com/train/2023-3/app-maipiao/12.14/APPdaoliu/bg_home.png) no-repeat;background-size:100% 100%;border-radius:",[0,16],";box-shadow:inset 0 0 15px 0 hsla(0,100%,87%,.3);box-sizing:border-box;margin:",[0,16],";padding:",[0,16]," ",[0,16]," ",[0,8],";position:relative}\n.",[1],"coupon-guide-app .",[1],"tit,.",[1],"new-guest-panel .",[1],"tit{align-items:flex-end;display:flex;text-indent:",[0,8],"}\n.",[1],"new-guest-panel .",[1],"tit{margin-bottom:",[0,12],"}\n.",[1],"coupon-guide-app .",[1],"tit{margin-bottom:",[0,40],"}\n.",[1],"coupon-guide-app .",[1],"tit .",[1],"price,.",[1],"new-guest-panel .",[1],"tit .",[1],"price{font-size:",[0,50],";line-height:",[0,44],"}\n.",[1],"new-guest-panel .",[1],"tit .",[1],"price{color:#333;font-weight:500}\n.",[1],"coupon-guide-app .",[1],"tit .",[1],"price{color:#f60;font-weight:600;margin-right:",[0,2],"}\n.",[1],"coupon-guide-app .",[1],"tit wx-image{height:",[0,34],";width:",[0,222],"}\n.",[1],"new-guest-panel .",[1],"tit wx-image{height:",[0,34],";width:",[0,168],"}\n.",[1],"coupon-guide-app .",[1],"tit wx-text{align-items:center;color:#f60;display:flex;font-size:",[0,22],";font-weight:400;letter-spacing:0;margin:0 ",[0,18],";vertical-align:middle}\n.",[1],"coupon-guide-app .",[1],"tit .",[1],"ifont-qus,.",[1],"new-guest-panel .",[1],"tit .",[1],"ifont-qus{color:#fa758a;font-size:",[0,28],"}\n.",[1],"coupon-guide-app .",[1],"list,.",[1],"new-guest-panel .",[1],"list{align-items:center;display:flex;flex:1;gap:",[0,8],";position:relative;z-index:1}\n.",[1],"new-guest-panel .",[1],"list{align-items:flex-end;height:",[0,174],";min-width:100%;overflow-y:scroll}\n.",[1],"new-guest-panel .",[1],"list::-webkit-scrollbar{display:none}\n.",[1],"coupon-guide-app .",[1],"item,.",[1],"new-guest-panel .",[1],"item{background:#fff;border-radius:",[0,12],";box-shadow:inset 0 0 15px 0 rgba(255,130,146,.25);color:#333;flex:1;height:",[0,158],";text-align:center}\n.",[1],"new-guest-panel .",[1],"item{min-width:",[0,180],"}\n.",[1],"new-guest-panel .",[1],"item:last-child{margin-right:",[0,16],"}\n.",[1],"new-guest-panel .",[1],"item:first-child{margin-left:",[0,16],"}\n.",[1],"coupon-guide-app .",[1],"item wx-image,.",[1],"new-guest-panel .",[1],"item wx-image{height:",[0,90],";margin-top:",[0,-20],";transform:translateY(2px);width:",[0,90],"}\n.",[1],"coupon-guide-app .",[1],"item .",[1],"title,.",[1],"new-guest-panel .",[1],"item .",[1],"title{font-size:",[0,28],";font-weight:600;line-height:",[0,36],";margin-bottom:",[0,4],"}\n.",[1],"coupon-guide-app .",[1],"item .",[1],"desc,.",[1],"new-guest-panel .",[1],"item .",[1],"desc{font-size:",[0,24],";line-height:",[0,30],";margin-bottom:",[0,18],"}\n.",[1],"coupon-guide-app .",[1],"item .",[1],"desc,.",[1],"coupon-guide-app .",[1],"item .",[1],"title{color:#333}\n.",[1],"new-guest-panel .",[1],"btn-get{align-items:center;background:linear-gradient(-249.33deg,#ff8a5b -.79%,#ff155b 96.95%);border-radius:16.5px 16.5px 16.5px 16.5px;display:flex;font-size:",[0,22],";height:",[0,52],";justify-content:center;line-height:",[0,52],";right:",[0,16],";white-space:nowrap;width:",[0,152],"}\n.",[1],"coupon-guide-app .",[1],"btn-get,.",[1],"new-guest-panel .",[1],"btn-get{color:#fff;font-family:PingFangSC-Semibold;font-weight:600;position:absolute;top:",[0,16],"}\n.",[1],"coupon-guide-app .",[1],"btn-get{background:linear-gradient(-90deg,#f60,#f80);border-radius:15px;display:inline-block;font-size:",[0,26],";line-height:",[0,34],";padding:",[0,12]," ",[0,24],";right:",[0,24],"}\n.",[1],"r-bg-btn-submit{background-repeat:no-repeat;background:url(https://images3.c-ctrip.com/train/2021/xiaochengxu/V8.45/%E6%8C%89%E9%92%AE@3x.png);background-size:cover;color:#a72f18;font-size:",[0,36],";font-weight:600;height:",[0,200],";line-height:",[0,200],";margin:",[0,70]," auto 0;width:",[0,550],"}\n.",[1],"new-guest-panel-mini{background:url(https://images3.c-ctrip.com/train/2022/app/8.52/zhuliucheng/xinkeganzhitixi/bg-liebiaoye.png) no-repeat,#fff;background-size:100% 100%;border-radius:",[0,12],";box-sizing:border-box;margin:",[0,16]," ",[0,16]," 0;padding:",[0,24],";position:relative}\n.",[1],"new-guest-panel-mini .",[1],"tit{align-items:flex-end;display:flex;flex-direction:row;margin-bottom:",[0,14],"}\n.",[1],"new-guest-panel-mini .",[1],"tit wx-image{height:",[0,30],";object-fit:contain;width:",[0,372],"}\n.",[1],"new-guest-panel-mini .",[1],"tit .",[1],"img1{width:",[0,128],"}\n.",[1],"new-guest-panel-mini .",[1],"tit .",[1],"img2{width:",[0,156],"}\n.",[1],"new-guest-panel-mini .",[1],"tit .",[1],"price{color:#f73452;font-size:",[0,40],";font-weight:400;height:",[0,48],";letter-spacing:",[0,-1.8],";margin:0 ",[0,4]," ",[0,-2]," ",[0,6],"}\n.",[1],"new-guest-panel-mini .",[1],"list{align-items:center;display:flex;gap:",[0,8],";overflow-x:auto;position:relative}\n.",[1],"new-guest-panel-mini .",[1],"list::-webkit-scrollbar{display:none}\n.",[1],"new-guest-panel-mini .",[1],"tag{background:#fef3f2;border-radius:",[0,4],";color:#ff3251;font-size:",[0,22],";line-height:",[0,24],";padding:",[0,6]," ",[0,8],";white-space:nowrap}\n.",[1],"new-guest-panel-mini .",[1],"check{bottom:",[0,24],";color:#111414;font-size:",[0,26],";line-height:",[0,34],";position:absolute;right:",[0,24],"}\n.",[1],"new-guest-slideup{background:#fff;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;box-shadow:inset 0 0 15px 0 hsla(0,100%,87%,.3);left:0;overflow:hidden;padding-bottom:env(safe-area-inset-bottom);position:fixed;width:100%;z-index:3002}\n.",[1],"new-guest-slideup::before{background:linear-gradient(0deg,#fff,#ffbcbc);content:\x22\x22;height:",[0,140],";left:0;opacity:.67;position:absolute;top:0;width:100%}\n.",[1],"new-guest-slideup .",[1],"ifont-closed-line{color:#666;font-size:",[0,28],";left:0;padding:",[0,40]," ",[0,30],";position:absolute;top:0;z-index:2}\n.",[1],"new-guest-slideup .",[1],"tit{align-items:flex-end;color:#333;display:flex;font-size:",[0,50],";font-weight:600;justify-content:center;margin-bottom:",[0,14],";padding-top:",[0,20],";position:relative;z-index:1}\n.",[1],"new-guest-slideup .",[1],"tit .",[1],"p{line-height:",[0,44],"}\n.",[1],"new-guest-slideup .",[1],"tit wx-image{height:",[0,34],";margin-right:",[0,10],";width:",[0,168],"}\n.",[1],"new-guest-slideup .",[1],"ifont-qus{color:#fa758a;font-size:",[0,28],"}\n.",[1],"new-guest-slideup .",[1],"expire{color:#555;font-size:",[0,24],";margin-bottom:",[0,32],";position:relative;text-align:center;z-index:1}\n.",[1],"new-guest-slideup .",[1],"return-cash-card{align-items:center;background:#fff;border:",[0,2]," solid #ffe0e5;border-radius:",[0,16],";box-sizing:border-box;display:flex;flex-direction:row;height:",[0,160],";margin:0 ",[0,32]," ",[0,28],";max-height:",[0,576],";position:relative;width:",[0,686],";z-index:1}\n.",[1],"return-cash-card::before{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/yilingqu.png) no-repeat;background-size:100% 100%;content:\x22\x22;height:",[0,104],";position:absolute;right:0;top:0;width:",[0,104],"}\n.",[1],"new-guest-slideup .",[1],"return-cash-card .",[1],"left{background:#ff5164;border-radius:",[0,16]," 0 0 ",[0,16],";color:#fff;height:",[0,160],";line-height:",[0,160],";text-align:center;width:",[0,188],"}\n.",[1],"new-guest-slideup .",[1],"return-cash-card .",[1],"left .",[1],"amount{font-family:SFProDisplay-Semibold;font-size:",[0,68],";font-weight:600}\n.",[1],"new-guest-slideup .",[1],"return-cash-card .",[1],"cont{margin-left:",[0,44],"}\n.",[1],"new-guest-slideup .",[1],"return-cash-card .",[1],"cont .",[1],"title{font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;line-height:",[0,42],"}\n.",[1],"new-guest-slideup .",[1],"return-cash-card .",[1],"cont .",[1],"desc{font-size:",[0,26],";line-height:",[0,34],";margin-top:",[0,6],"}\n.",[1],"new-guest-slideup .",[1],"box{background:#fff;border:",[0,2]," solid #ffe0e5;border-radius:",[0,16],";box-sizing:border-box;margin:0 ",[0,32],";max-height:",[0,576],";padding:",[0,28],";position:relative;z-index:1}\n.",[1],"new-guest-slideup .",[1],"box::before{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/yilingqu.png) no-repeat;background-size:100% 100%;content:\x22\x22;height:",[0,104],";position:absolute;right:0;top:0;width:",[0,104],"}\n.",[1],"new-guest-slideup .",[1],"sub{color:#111;font-size:",[0,30],";line-height:",[0,40],";margin-bottom:",[0,28],"}\n.",[1],"new-guest-slideup .",[1],"list{max-height:",[0,480],";overflow:auto}\n.",[1],"new-guest-slideup .",[1],"item{align-items:center;display:flex;height:",[0,100],";justify-content:space-between;margin-bottom:",[0,32],"}\n.",[1],"new-guest-slideup .",[1],"item:last-child{margin-bottom:0}\n.",[1],"new-guest-slideup .",[1],"item .",[1],"icon{height:",[0,100],";margin-right:",[0,16],";width:",[0,100],"}\n.",[1],"new-guest-slideup .",[1],"item .",[1],"cont{display:flex;flex-direction:column;gap:",[0,6],";justify-content:center;margin-right:auto}\n.",[1],"new-guest-slideup .",[1],"item .",[1],"title{color:#333;font-size:",[0,34],";font-weight:600}\n.",[1],"new-guest-slideup .",[1],"item .",[1],"desc{color:#333;font-size:",[0,26],"}\n.",[1],"new-guest-slideup .",[1],"item .",[1],"value{background:#fff2f4;border-radius:",[0,10],";color:#f73452;display:flex;flex-direction:column;font-size:",[0,24],";line-height:",[0,30],";padding:",[0,8]," ",[0,20],"}\n.",[1],"pop-guide-app{background:url(https://images3.c-ctrip.com/train/2023-3/app-maipiao/12.14/APPdaoliu/bg_popup2.png) no-repeat;background-size:cover}\n.",[1],"pop-guide-app .",[1],"btn-submit{background:url(https://images3.c-ctrip.com/train/2023-3/app-maipiao/12.14/APPdaoliu/button_qlq.png) no-repeat;background-size:contain;bottom:",[0,60],";color:#a72f18;font-size:",[0,36],";font-weight:600;height:",[0,180],";margin:0 auto;position:absolute;width:100%}\n.",[1],"pop-guide-app .",[1],"dialog-hd{display:flex;left:",[0,60],";position:absolute;top:",[0,-136],"}\n.",[1],"pop-guide-app .",[1],"dialog-hd .",[1],"avatar{border:2px solid #fff;border-radius:50%;height:",[0,88],";width:",[0,88],"}\n.",[1],"pop-guide-app .",[1],"dialog-hd .",[1],"txt{background:url(\x22https://images3.c-ctrip.com/train/dulujie/bg_dialog1@3x.png\x22) no-repeat;background-size:100% 100%;color:#9a9ad0;font-size:",[0,28],";height:",[0,88],";line-height:",[0,88],";margin-left:",[0,16],";text-align:center;width:",[0,436],"}\n.",[1],"pop-cards-bd{display:flex}\n.",[1],"pop-cards-bd .",[1],"item{align-items:center;border-radius:6px;box-sizing:border-box;flex:1;padding:",[0,30]," ",[0,16]," ",[0,20],";position:relative;text-align:center}\n.",[1],"pop-cards-bd .",[1],"item .",[1],"icon{height:",[0,90],";width:",[0,90],"}\n.",[1],"pop-cards-bd .",[1],"item .",[1],"tit{color:#955d32;font-size:",[0,28],";font-weight:600;line-height:",[0,36],";margin-top:",[0,4],"}\n.",[1],"pop-cards-bd .",[1],"item .",[1],"txt{color:#955d32;font-size:",[0,24],";line-height:",[0,30],";margin-top:",[0,4],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/components/StudentCard/studentcard.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/components/StudentCard/studentcard.wxss']=[".",[1],"banner-jinli{background:url(https://images3.c-ctrip.com/train/applets/8.17/bg_koii@3x.png) no-repeat;background-size:100% ",[0,146],";height:",[0,146],";margin:",[0,20],";position:relative}\n.",[1],"banner-jinli .",[1],"btn-go{background:-webkit-linear-gradient(top left,#ff8a5b,#ff155b);border-radius:",[0,66],";color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,66],";line-height:",[0,66],";padding:0;position:absolute;right:",[0,32],";top:",[0,40],";width:",[0,186],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/components/favoriteModal/favoriteModal.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/components/favoriteModal/favoriteModal.wxss']=[".",[1],"pop-mid-bd-f{display:table-cell;vertical-align:middle}\n.",[1],"pop-add-tips{bottom:0;display:table;height:100%;left:0;position:fixed;right:0;top:0;width:100%;z-index:3002}\n.",[1],"pop-add-tips .",[1],"img-tips{height:",[0,270],";position:absolute;right:",[0,100],";top:",[0,5],";width:",[0,414],"}\n.",[1],"pop-add-tips .",[1],"add-top{color:#fff;font-size:",[0,28],";position:absolute;right:",[0,120],";text-align:right;top:",[0,20],";width:",[0,240],"}\n.",[1],"pop-add-tips .",[1],"add-top .",[1],"add-arr{background:url(https://images3.c-ctrip.com/train/wechat/ic_arrow_guide@3x.png) no-repeat;background-size:100% 100%;height:",[0,76],";margin:0 auto ",[0,4],";width:",[0,56],"}\n.",[1],"pop-collect-f{background:url(https://images3.c-ctrip.com/train/xiaochengxu/8.34/image_pay_pop@3x.png) no-repeat;background-size:100% 100%;height:",[0,776],";margin:0 auto;padding:0;position:relative;top:",[0,-90],";width:",[0,602],"}\n.",[1],"pop-collect-f .",[1],"ifont-closed{bottom:",[0,-140],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/components/robCouponPop/robCouponPop.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/components/robCouponPop/robCouponPop.wxss']=[".",[1],"pop-mid-box{display:table-cell;vertical-align:middle}\n.",[1],"rob-pop-shadow{background-color:#000;bottom:0;height:100%;left:0;opacity:.5;position:fixed;right:0;top:0;width:100%;z-index:999}\n.",[1],"task-reward-pop{background:#fff;border-radius:8px 8px 8px 8px;height:auto;left:50%;position:fixed;top:50%;transform:translate(-50%,-50%);width:calc(100% - ",[0,148],");z-index:1000}\n.",[1],"task-reward-pop .",[1],"pop-mid-box{align-items:center;display:flex;flex-direction:column;padding:",[0,40],";position:relative}\n.",[1],"task-reward-pop .",[1],"task-reward-background{background:url(https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/pic_gift.png) no-repeat;background-size:contain;height:",[0,288],";left:0;position:absolute;top:",[0,-113],";width:100%}\n.",[1],"task-reward-pop .",[1],"task-reward-title{color:#1f3c64;font-family:PingFangSC-Semibold;font-size:",[0,40],";font-weight:600;line-height:",[0,52],";margin-bottom:",[0,10],";margin-top:",[0,104],";position:relative}\n.",[1],"task-reward-pop .",[1],"task-reward-subtitle{color:#666;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;letter-spacing:0;line-height:",[0,44],";margin-bottom:",[0,10],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags{align-items:center;display:flex;margin-bottom:",[0,32],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tag-left{margin-right:",[0,12],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tag-left wx-text{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;letter-spacing:0;opacity:.8}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tag-left .",[1],"speed{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;letter-spacing:0;opacity:1}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"kuaisu{margin-right:",[0,14],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tisheng{margin:0 ",[0,8]," 0 ",[0,4],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"sheng{margin-right:",[0,14],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tag-right{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:600;letter-spacing:0;line-height:",[0,44],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tag-container{align-items:center;border-radius:",[0,24]," ",[0,6]," ",[0,24]," ",[0,6],";display:flex;padding:",[0,14]," ",[0,24]," ",[0,14]," ",[0,14],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tag-container wx-image{height:",[0,40],";width:",[0,40],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tag-left{background:linear-gradient(-90deg,#ff6846,#ffb520)}\n.",[1],"task-reward-pop .",[1],"task-reward-tags .",[1],"tag-right{background:linear-gradient(-90deg,#17c88e,#3be6ad)}\n.",[1],"task-reward-pop .",[1],"split-line{background:linear-gradient(270deg,#fff,#0099f940 50%,#fff);height:1px;margin-bottom:",[0,24],";width:",[0,460],"}\n.",[1],"task-reward-pop .",[1],"task-reward-tip{color:#666;font-family:PingFangSC-Regular;font-size:",[0,30],";font-weight:400;letter-spacing:0;line-height:",[0,44],";margin-bottom:",[0,16],"}\n.",[1],"task-reward-pop .",[1],"task-reward-ticket{align-items:center;background:url(https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/kupon.png) no-repeat;background-size:contain;border-radius:5px;box-sizing:border-box;display:flex;height:",[0,136],";margin-bottom:",[0,32],";width:100%}\n.",[1],"task-reward-pop .",[1],"task-reward-ticket .",[1],"ticket-left{color:#b54920;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600;height:",[0,136],";line-height:",[0,136],";text-align:center;width:",[0,136],"}\n.",[1],"task-reward-pop .",[1],"task-reward-ticket .",[1],"ticket-stick{border-right:1px dashed #bc2926;height:calc(100% - ",[0,20],");width:1px}\n.",[1],"task-reward-pop .",[1],"task-reward-ticket .",[1],"ticket-left .",[1],"discount{color:#b54920;font-family:PingFangSC-Semibold;font-size:",[0,64],";font-weight:600;padding-left:",[0,4],"}\n.",[1],"task-reward-pop .",[1],"task-reward-ticket .",[1],"ticket-right{align-items:center;display:flex;justify-content:space-between}\n.",[1],"task-reward-pop .",[1],"task-reward-ticket .",[1],"ticket-info{margin-left:",[0,20],"}\n.",[1],"task-reward-pop .",[1],"task-reward-ticket .",[1],"ticket-title{color:#b54920;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:600}\n.",[1],"task-reward-pop .",[1],"task-reward-ticket .",[1],"ticket-desc{color:#b54920;font-family:PingFangSC-Light;font-size:",[0,24],";font-weight:300}\n.",[1],"task-reward-pop .",[1],"task-reward-btn{background:linear-gradient(-90deg,#0076f5,#00a7fa);border-radius:6px;color:#fff;font-family:PingFangSC-Regular;font-size:",[0,34],";font-weight:400;letter-spacing:0;line-height:",[0,42],";padding:",[0,24]," 0;width:100%}\n.",[1],"task-reward-pop .",[1],"countdown{color:#999;font-family:SFProText-Regular;font-size:",[0,22],";font-weight:400;margin:",[0,16]," 0 ",[0,24],"}\n.",[1],"task-receive-pop .",[1],"pop-mid-box{padding-bottom:0}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss']=[".",[1],"wx_unlimit_qrcode_wrap{font-family:Source Han Sans CN,Hiragino Sans GB,Microsoft Yahei,sans-serif;text-align:center}\n.",[1],"wx_unlimit_qrcode_wrap wx-image{display:block;margin:45% auto 20px;width:140px}\n.",[1],"ani_dot{display:inline-block;font-family:simsun;overflow:hidden;vertical-align:bottom;width:1.5em}\n@-webkit-keyframes dot{0%{margin-right:1.5em;width:0}\n33%{margin-right:1em;width:.5em}\n66%{margin-right:.5em;width:1em}\n100%{margin-right:0;width:1.5em}\n}.",[1],"ani_dot{animation:dot 2s step-start infinite;-webkit-animation:dot 2s step-start infinite}\n@keyframes dot{0%{margin-right:1.5em;width:0}\n33%{margin-right:1em;width:.5em}\n66%{margin-right:.5em;width:1em}\n100%{margin-right:0;width:1.5em}\n}",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/iconfont.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/iconfont.wxss']=["[class*\x3d\x22 ifont-\x22],[class^\x3d\x22ifont-\x22]{-webkit-font-smoothing:antialiased;-moz-osx-font-smoothing:grayscale;display:inline-block;font-family:train-iconfont!important;font-style:normal;vertical-align:middle}\n.",[1],"ifont-add:before{content:\x22\\e7f8\x22;font-family:train-iconfont}\n.",[1],"ifont-radio:before{content:\x22\\e7f9\x22;font-family:train-iconfont}\n.",[1],"ifont-checkbox:before{content:\x22\\e7ff\x22;font-family:train-iconfont}\n.",[1],"ifont-checked:before{content:\x22\\e7fa\x22;font-family:train-iconfont}\n.",[1],"ifont-del:before{content:\x22\\e7fb\x22;font-family:train-iconfont}\n.",[1],"ifont-detail:before{content:\x22\\e7fc\x22}\n.",[1],"ifont-arr:before{content:\x22\\e7fd\x22;font-family:train-iconfont}\n.",[1],"ifont-cert:before{content:\x22\\e7fe\x22;font-family:train-iconfont}\n.",[1],"ifont-closed:before{content:\x22\\e800\x22;font-family:train-iconfont}\n.",[1],"ifont-edit:before{content:\x22\\e801\x22;font-family:train-iconfont}\n.",[1],"ifont-wechat:before{content:\x22\\e802\x22;font-family:train-iconfont}\n.",[1],"ifont-triangle:before{content:\x22\\e803\x22;font-family:train-iconfont}\n.",[1],"ifont-clean:before{content:\x22\\e804\x22;font-family:train-iconfont}\n.",[1],"ifont-screen:before{content:\x22\\e805\x22;font-family:train-iconfont}\n.",[1],"ifont-filtercheck:before{content:\x22\\e806\x22;font-family:train-iconfont}\n.",[1],"ifont-qun:before{content:\x22\\e813\x22;font-family:train-iconfont}\n.",[1],"ifont-pyq:before{content:\x22\\e814\x22;font-family:train-iconfont}\n.",[1],"ifont-on:before{content:\x22\\e841\x22;font-family:train-iconfont}\n.",[1],"ifont-select:before{content:\x22\\e834\x22;font-family:train-iconfont}\n.",[1],"ifont-tips:before{content:\x22\\e73a\x22;font-family:train-iconfont}\n.",[1],"ifont-qus:before{content:\x22\\e84a\x22;font-family:train-iconfont}\n.",[1],"ifont-horn:before{content:\x22\\e84b\x22;font-family:train-iconfont}\n.",[1],"ifont-railway:before{content:\x22\\e850\x22;font-family:train-iconfont}\n.",[1],"ifont-wechat-w:before{content:\x22\\e854\x22;font-family:train-iconfont}\n.",[1],"ifont-closed-line:before{content:\x22\\e86e\x22;font-family:train-iconfont}\n.",[1],"ifont-refresh:before{content:\x22\\e870\x22;font-family:train-iconfont}\n.",[1],"ifont-menu:before{content:\x22\\e87c\x22;font-family:train-iconfont}\n.",[1],"ifont-more:before{content:\x22\\e891\x22;font-family:train-iconfont}\n.",[1],"ifont-gou:before{content:\x22\\e890\x22;font-family:train-iconfont}\n.",[1],"ifont-invite:before{content:\x22\\e899\x22;font-family:train-iconfont}\n.",[1],"ifont-lead:before{content:\x22\\e89a\x22;font-family:train-iconfont}\n.",[1],"ifont-detail:before{content:\x22\\e898\x22;font-family:train-iconfont}\n.",[1],"ifont-back:before{content:\x22\\e897\x22;font-family:train-iconfont}\n.",[1],"ifont-local:before{content:\x22\\e89b\x22;font-family:train-iconfont}\n.",[1],"ifont-gou2:before{content:\x22\\e89c\x22;font-family:train-iconfont}\n.",[1],"ifont-home:before{content:\x22\\e608\x22;font-family:train-iconfont}\n.",[1],"ifont-lock:before{content:\x22\\e8a9\x22;font-family:train-iconfont}\n.",[1],"ifont-numminus:before{content:\x22\\e8aa\x22;font-family:train-iconfont}\n.",[1],"ifont-numadd:before{content:\x22\\e8ab\x22;font-family:train-iconfont}\n.",[1],"ifont-scan:before{content:\x22\\e8b7\x22;font-family:train-iconfont}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/numberFont.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/numberFont.wxss']=[".",[1],"number-zx2{font-family:train-number-font}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/pop-box.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/pop-box.wxss']=[".",[1],"backmask{background-color:transparent;bottom:0;left:0;position:fixed;right:0;top:0;transition:all .3s ease-in-out;z-index:-1}\n.",[1],"backmask.",[1],"active{background-color:rgba(0,0,0,.7);z-index:960}\n.",[1],"backmask.",[1],"bargainRule.",[1],"active{z-index:1001}\n.",[1],"backmask.",[1],"pay-detail-bd{bottom:calc(",[0,154]," + env(safe-area-inset-bottom))}\n.",[1],"pop-botm{background:#fff;border-radius:16px 16px 0 0;bottom:0;left:0;padding-bottom:env(safe-area-inset-bottom);position:fixed;right:0;top:auto;transform:translate3d(0,200%,0);transition:all .3s ease-in-out;z-index:1000}\n.",[1],"pop-botm.",[1],"cancelrob{z-index:3002}\n.",[1],"pop-botm.",[1],"active{transform:translate3d(0,0,0)}\n.",[1],"pop-botm-hd{align-items:center;display:flex;height:",[0,104],";line-height:",[0,104],"}\n.",[1],"pop-botm-hd .",[1],"btn-cancel,.",[1],"pop-botm-hd .",[1],"btn-submit{font-size:",[0,30],";text-align:center;width:",[0,120],"}\n.",[1],"pop-botm-hd .",[1],"lbox,.",[1],"pop-botm-hd .",[1],"rbox{text-align:center;width:",[0,120],"}\n.",[1],"pop-botm-hd .",[1],"btn-cancel{color:#999}\n.",[1],"pop-botm-hd .",[1],"btn-submit{color:#0086f6;font-weight:600}\n.",[1],"pop-botm-hd .",[1],"tit{flex:1;font-size:",[0,34],";font-weight:600;text-align:center}\n.",[1],"pop-botm-hd .",[1],"tit.",[1],"tleft{margin-left:",[0,32],";text-align:left}\n.",[1],"pop-botm-hd .",[1],"btn-closed{border:",[0,3]," solid #ccc;border-radius:",[0,40],";height:",[0,40],";margin-right:",[0,32],";position:relative;width:",[0,40],"}\n.",[1],"pop-botm-hd .",[1],"btn-closed::after,.",[1],"pop-botm-hd .",[1],"btn-closed::before{background:#999;content:\x22\x22;height:",[0,4],";left:50%;margin:",[0,-2]," 0 0 ",[0,-12],";position:absolute;top:50%;width:",[0,24],"}\n.",[1],"pop-botm-hd .",[1],"btn-closed::before{transform:rotate(45deg)}\n.",[1],"pop-botm-hd .",[1],"btn-closed::after{transform:rotate(-45deg)}\n.",[1],"pop-botm-hd .",[1],"ifont-closed-line{color:#666;font-style:",[0,28],"}\n.",[1],"pop-botm-bd .",[1],"book-tips{margin:",[0,8]," ",[0,32],"}\n.",[1],"pop-botm-bd.",[1],"iphone{padding-bottom:env(safe-area-inset-bottom)}\n.",[1],"botm-tips{background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -6px 12px hsla(0,0%,80%,.25);color:#f70;font-size:",[0,24],";line-height:",[0,30],";padding:",[0,20]," ",[0,32],";position:relative;z-index:60}\n.",[1],"pop-mid{background:#fff;border-radius:",[0,16],";box-sizing:border-box;display:none;left:50%;position:fixed;top:50%;transform:translate(-50%,-50%);width:",[0,600],";z-index:1000}\n.",[1],"pop-mid.",[1],"bargainRule{z-index:1001}\n.",[1],"pop-mid.",[1],"active{display:block}\n.",[1],"pop-mid .",[1],"ifont-closed{bottom:",[0,-140],";color:#fff;font-size:",[0,68],";height:",[0,80],";left:50%;line-height:",[0,80],";position:absolute;text-align:center;transform:translateX(-50%);width:",[0,80],"}\n.",[1],"pop-full{-webkit-overflow-scrolling:touch;background:#fff;bottom:0;display:none;left:0;overflow-y:auto;padding:",[0,40]," ",[0,32],";position:fixed;right:0;top:0;z-index:1000}\n.",[1],"pop-full.",[1],"active{display:block}\n.",[1],"pop-full .",[1],"txt{font-size:",[0,26],";line-height:",[0,36],";margin-bottom:",[0,16],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/repeatCss/couponGuideApp.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/repeatCss/couponGuideApp.wxss']=[".",[1],"pop-guide-app{box-sizing:border-box;height:",[0,732],";left:50%;padding:",[0,86]," ",[0,63]," ",[0,27],";position:fixed;top:50%;transform:translate(-50%,-50%);width:",[0,750],";z-index:3002}\n.",[1],"pop-guide-app .",[1],"ifont-closed{bottom:",[0,-100],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-guide-app-hd{margin-top:",[0,35],";text-align:center}\n.",[1],"pop-guide-app-hd .",[1],"tit{color:#303143;font-size:",[0,36],";font-weight:600;line-height:1}\n.",[1],"pop-guide-app-hd .",[1],"tgold{color:#f73452}\n.",[1],"pop-guide-app-bd{margin:",[0,36]," 0 ",[0,76],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/repeatCss/fanxianNewCustomerPop.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/repeatCss/fanxianNewCustomerPop.wxss']=[".",[1],"pop-xinke-tequan{box-sizing:border-box;height:",[0,732],";left:50%;padding:",[0,86]," ",[0,63]," ",[0,27],";position:fixed;top:50%;transform:translate(-50%,-50%);width:",[0,750],";z-index:3002}\n.",[1],"pop-xinke-tequan .",[1],"ifont-closed{bottom:",[0,-100],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-xinke-tequan-hd{text-align:center}\n.",[1],"pop-xinke-tequan-hd .",[1],"tit{color:#303143;font-size:",[0,36],";font-weight:600;line-height:1}\n.",[1],"pop-xinke-tequan-hd .",[1],"tgold{color:#dba46f;font-family:DIN Alternate}\n.",[1],"pop-xinke-tequan-bd{margin:",[0,36]," 0 ",[0,76],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/common/repeatCss/indexFanxianRobshare.wxss'))__COMMON_STYLESHEETS__['./pages/train/common/repeatCss/indexFanxianRobshare.wxss']=[".",[1],"xinke-tequan-hd .",[1],"cont{flex:1}\n.",[1],"xinke-tequan-hd .",[1],"tit{color:#262737;font-size:",[0,32],";font-weight:600}\n.",[1],"xinke-tequan-hd .",[1],"tit wx-text{color:#dba46f;font-family:DIN Alternate}\n.",[1],"xinke-tequan-hd .",[1],"txt{color:#a3a3b5;font-size:",[0,22],";margin-top:",[0,4],"}\n.",[1],"xinke-tequan-hd .",[1],"btn-get{background:-webkit-linear-gradient(left,#ebc9b0,#dc995a);border-radius:",[0,66],";color:#262737;font-size:",[0,26],";font-weight:600;height:",[0,66],";line-height:",[0,66],";width:",[0,192],"}\n.",[1],"xinke-tequan-bd{padding:",[0,8]," ",[0,32]," ",[0,32],"}\n.",[1],"card-equity-bd{display:flex}\n.",[1],"card-equity-bd .",[1],"item{background:#f7f7fb;border-radius:6px;box-sizing:border-box;flex:1;height:",[0,248],";margin-right:",[0,18],";padding:",[0,60]," ",[0,20]," ",[0,20],";position:relative;text-align:center}\n.",[1],"card-equity-bd .",[1],"item:last-child{margin-right:0}\n.",[1],"card-equity-bd .",[1],"item::after{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/icon-and.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,62],";position:absolute;right:",[0,-40],";top:",[0,94],";width:",[0,62],";z-index:2}\n.",[1],"card-equity-bd .",[1],"item:last-child::after{display:none}\n.",[1],"card-equity-bd .",[1],"tag{background:-webkit-linear-gradient(left,#ebc9b0,#dc995a);border-radius:0 0 3px 3px;color:#fff;font-size:",[0,18],";left:50%;line-height:",[0,32],";padding:0 ",[0,10],";position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}\n.",[1],"card-equity-bd .",[1],"icon{border-radius:",[0,70],";box-shadow:0 3px 10px hsla(29,69%,70%,.16);height:",[0,70],";width:",[0,70],"}\n.",[1],"card-equity-bd .",[1],"tit{font-size:",[0,30],";font-weight:600;margin-top:",[0,20],"}\n.",[1],"card-equity-bd .",[1],"txt{align-items:center;color:#a3a3b5;display:flex;flex-flow:row wrap;font-size:",[0,22],";margin-top:",[0,4],"}\n.",[1],"card-equity-bd .",[1],"ifont-detail{font-size:",[0,20],";margin:2px 0 0 ",[0,6],"}\n",];if (!__COMMON_STYLESHEETS__.hasOwnProperty('./pages/train/robshare/lostUserPop/lostUserPop.wxss'))__COMMON_STYLESHEETS__['./pages/train/robshare/lostUserPop/lostUserPop.wxss']=[".",[1],"pop-lost-sec{align-items:center;background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/hb-di2.png)no-repeat;background-size:cover;display:flex;flex-direction:column;height:",[0,750],";left:50%;position:absolute;top:43%;transform:translate(-50%,-50%);width:",[0,644],";z-index:998}\n.",[1],"pop-lost-sec .",[1],"ifont-closed{bottom:",[0,-270],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-lost-sec .",[1],"title{align-items:center;display:flex;margin-bottom:",[0,22],";margin-top:",[0,4],"}\n.",[1],"pop-lost-sec .",[1],"title wx-text{color:#ff5210;font-family:AlibabaPuHuiTi-Medium;font-size:",[0,36],";font-weight:500;padding-right:",[0,8],"}\n.",[1],"pop-lost-sec .",[1],"subtitle{color:#ff8a5d;font-family:AlibabaPuHuiTi-Medium;font-size:",[0,24],";font-weight:500;margin-bottom:",[0,16],"}\n.",[1],"pop-lost-sec .",[1],"hidden{visibility:hidden}\n.",[1],"pop-lost-sec .",[1],"pop-botm{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/hb-qian.png)no-repeat;background-size:cover;bottom:",[0,-138],";height:",[0,348],";position:absolute;width:100%}\n.",[1],"pop-lost-sec .",[1],"pop-botm wx-button{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/button@3x.png)no-repeat;background-size:contain;border:none;color:#a72f18;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:600;height:",[0,302],";left:50%;padding-top:",[0,72],";position:absolute;text-shadow:0 5px 6px 0 rgba(141,63,17,.17);top:63%;transform:translate(-50%,-50%);width:100%}\n.",[1],"pop-lost-sec .",[1],"pop-botm .",[1],"tips{bottom:",[0,42],";color:hsla(0,0%,100%,.7);font-size:",[0,24],";left:50%;position:absolute;text-align:center;transform:translate(-50%,0);width:100%}\n.",[1],"pop-lost-sec .",[1],"coupon-container{align-items:center;background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/quan-da.png)no-repeat;background-size:contain;display:flex;height:",[0,150],";margin-bottom:",[0,8],";position:relative;width:",[0,532],"}\n.",[1],"pop-lost-sec .",[1],"coupon-list{height:",[0,600],";overflow-y:auto;padding-bottom:",[0,150],"}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"receive-tag{background:#ff8a3c;border-radius:0 ",[0,20]," 0 ",[0,20],";color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,20],";font-weight:600;padding:",[0,2]," ",[0,20],";position:absolute;right:0;top:0}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-left .",[1],"tag{background:#ffaf76;border-radius:",[0,12]," 0 ",[0,12]," 0;color:#fff;font-family:AlibabaPuHuiTi_2_65_Medium;font-size:",[0,18],";font-weight:500;padding:",[0,2]," ",[0,8],";position:absolute;right:",[0,6],";top:",[0,8],"}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-left{align-items:baseline;color:#ff5210;display:inline-flex;font-family:PingFangSC-Semibold;font-size:",[0,24],";font-weight:600;justify-content:center;position:relative;width:32%}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-left .",[1],"num{font-size:",[0,60],"}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-right{padding-left:",[0,32],"}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-right .",[1],"coupon-title{color:#ff5210;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-right .",[1],"coupon-desc{color:#f60;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400}\n.",[1],"coin-decoration{pointer-events:none;position:absolute;top:19%;z-index:2000}\n.",[1],"backmask{background:rgba(0,0,0,.8);bottom:0;left:0;opacity:0;position:absolute;right:0;top:0;transition:all .5s;visibility:hidden;z-index:960}\n.",[1],"backmask.",[1],"active{opacity:1;visibility:visible}\n.",[1],"pop-lost-sec .",[1],"assist-info{align-items:center;display:flex;flex-direction:column;justify-content:center;position:absolute;top:-20px;transform:translateY(-100%);width:300px}\n.",[1],"pop-lost-sec .",[1],"assist-info wx-image{height:26px!important;margin-bottom:4px}\n.",[1],"pop-lost-sec .",[1],"assist-info wx-text{color:#ccc;font-family:PingFangSC-Medium;font-size:14px;font-weight:500;letter-spacing:-.09px;line-height:20px}\n",];
var setCssToHead = function(file, _xcInvalid, info) {
var Ca = {};
var css_id;
var info = info || {};
var _C = __COMMON_STYLESHEETS__
function makeup(file, opt) {
var _n = typeof(file) === "string";
if ( _n && Ca.hasOwnProperty(file)) return "";
if ( _n ) Ca[file] = 1;
var ex = _n ? _C[file] : file;
var res="";
for (var i = ex.length - 1; i >= 0; i--) {
var content = ex[i];
if (typeof(content) === "object")
{
var op = content[0];
if ( op == 0 )
res = transformRPX(content[1], opt.deviceWidth) + (window.__convertRpxToVw__ ? "vw" : "px") + res;
else if ( op == 1)
res = opt.suffix + res;
else if ( op == 2 )
res = makeup(content[1], opt) + res;
}
else
res = content + res
}
return res;
}
var styleSheetManager = window.__styleSheetManager2__
var rewritor = function(suffix, opt, style){
opt = opt || {};
suffix = suffix || "";
opt.suffix = suffix;
if ( opt.allowIllegalSelector != undefined && _xcInvalid != undefined )
{
if ( opt.allowIllegalSelector )
console.warn( "For developer:" + _xcInvalid );
else
{
console.error( _xcInvalid );
}
}
Ca={};
css = makeup(file, opt);
if (styleSheetManager) {
var key = (info.path || Math.random()) + ':' + suffix
if (!style) {
styleSheetManager.addItem(key, info.path);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, true);
});
}
styleSheetManager.setCss(key, css);
return;
}
if ( !style )
{
var head = document.head || document.getElementsByTagName('head')[0];
style = document.createElement('style');
style.type = 'text/css';
style.setAttribute( "wxss:path", info.path );
head.appendChild(style);
window.__rpxRecalculatingFuncs__.push(function(size){
opt.deviceWidth = size.width;
rewritor(suffix, opt, style);
});
}
if (style.styleSheet) {
style.styleSheet.cssText = css;
} else {
if ( style.childNodes.length == 0 )
style.appendChild(document.createTextNode(css));
else
style.childNodes[0].nodeValue = css;
}
}
return rewritor;
}
setCssToHead([])();setCssToHead([],undefined,{path:"./pages/train/app.wxss"})();;__wxAppCode__['pages/train/common/components/NewCustomerRight/newGuest.templates.wxss'] = setCssToHead([],undefined,{path:"./pages/train/common/components/NewCustomerRight/newGuest.templates.wxss"});__wxAppCode__['pages/train/common/components/StudentCard/studentcard.wxss'] = setCssToHead([[2,"./pages/train/common/components/StudentCard/studentcard.wxss"]],undefined,{path:"./pages/train/common/components/StudentCard/studentcard.wxss"});__wxAppCode__['pages/train/common/components/favoriteModal/favoriteModal.wxss'] = setCssToHead([[2,"./pages/train/common/components/favoriteModal/favoriteModal.wxss"]],undefined,{path:"./pages/train/common/components/favoriteModal/favoriteModal.wxss"});__wxAppCode__['pages/train/common/components/passengerInfoBox/passengerInfoBox.wxss'] = setCssToHead([],undefined,{path:"./pages/train/common/components/passengerInfoBox/passengerInfoBox.wxss"});__wxAppCode__['pages/train/common/components/robCouponPop/robCouponPop.wxss'] = setCssToHead([[2,"./pages/train/common/components/robCouponPop/robCouponPop.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/common/components/robCouponPop/robCouponPop.wxss:1:2081)",{path:"./pages/train/common/components/robCouponPop/robCouponPop.wxss"});__wxAppCode__['pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"});__wxAppCode__['pages/train/robshare/lostUserPop/lostUserPop.wxss'] = setCssToHead([[2,"./pages/train/robshare/lostUserPop/lostUserPop.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/robshare/lostUserPop/lostUserPop.wxss:1:3509)",{path:"./pages/train/robshare/lostUserPop/lostUserPop.wxss"});;}var __subPageFrameEndTime__=Date.now();__subPageFrameReady__('/pages/train/');$gwx45_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_0 || [];
function gz$gwx45_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'canvas-box'])
Z([3,'myImage'])
Z([3,'noop'])
Z([3,'canvas'])
Z([a,[3,'width: '],[[7],[3,'backgroundWidth']],[3,'px;height: '],[[7],[3,'backgroundHeight']],[3,'px']])
Z([3,'handleSave'])
Z([3,'btn'])
Z([[2,'!'],[[7],[3,'showBtn']]])
Z([a,[3,'background: url('],[[7],[3,'btnUrl']],[3,') no-repeat;background-size: 100% 100%;']])
Z([a,[3,'\n    '],[[7],[3,'btnText']],[3,'\n']])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_1
}
function gz$gwx45_XC_0_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2
__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([a,[3,'top-bar '],[[2,'?:'],[[7],[3,'scollMove']],[1,'fixed'],[1,'']]])
Z([a,[3,'padding-top: '],[[7],[3,'statusBarHeight']],[3,'px']])
Z([[2,'!'],[[7],[3,'firstStack']]])
Z([3,'goBack'])
Z([3,'ifont-back'])
Z([3,'tit'])
Z([3,'携程抢票'])
Z([3,'scrollMove'])
Z([3,'index-box'])
Z([3,'true'])
Z([a,[3,'height: '],[[7],[3,'systemHeight']],[3,'px;']])
Z([[7],[3,'IsSelf']])
Z([3,'owner-top'])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([3,'owner-top-bd'])
Z([3,'lbox'])
Z([3,'icon-rock'])
Z([3,'icon-light'])
Z([3,'cont'])
Z([a,[3,'tit '],[[2,'?:'],[[2,'=='],[[7],[3,'GrabOrderStatus']],[1,0]],[1,''],[1,'suc']]])
Z([[7],[3,'ArriveStation']])
Z([3,'txt'])
Z([a,[3,'开往「'],[[7],[3,'ArriveStation']],[3,'」的火车票']])
Z([a,[3,'guest-top '],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Type']],[1,2]],[1,'stu'],[1,'']]])
Z([a,z[2][1],z[2][2],z[2][3]])
Z([3,'guest-top-bd'])
Z([3,'slogan'])
Z(z[22])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Type']],[1,2]],[1,'学生'],[1,'新客']],[3,'专享· 直升最高速抢票 · 价值'],[[6],[[7],[3,'RightsInfo']],[3,'OriginPrice']],[3,'元']])
Z([3,'wrap'])
Z([[2,'!'],[[7],[3,'IsSelf']]])
Z([3,'notice-box'])
Z([3,'avatar'])
Z([[2,'||'],[[7],[3,'Avatar']],[1,'https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/avatar.png']])
Z([[7],[3,'NotCanAssistedReason']])
Z(z[19])
Z([a,[[7],[3,'NotCanAssistedReason']]])
Z(z[21])
Z(z[19])
Z([3,'我正在抢去'])
Z([3,'strong'])
Z([a,[3,'「'],z[23][2],[3,'」']])
Z([3,'的火车票，急需您的支援！'])
Z([[2,'||'],[[2,'&&'],[[2,'!'],[[7],[3,'IsSelf']]],[[7],[3,'IsCanAssisted']]],[[2,'&&'],[[2,'&&'],[[7],[3,'IsSelf']],[[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Status']],[1,0]]],[[2,'=='],[[7],[3,'GrabOrderStatus']],[1,0]]]])
Z([3,'card-box without-side-margin'])
Z([[2,'&&'],[[7],[3,'showWecom']],[[7],[3,'wecomQRCode']]])
Z([3,'qrcode-container'])
Z([3,'title'])
Z([3,'\n                        长按扫码添加好友\n                    '])
Z([3,'subtitle'])
Z([3,'\n                        可立即为好友助力\n                    '])
Z([3,'onTouchEnd'])
Z([3,'onTouchMove'])
Z([3,'onTouchStart'])
Z([3,'qrcode'])
Z([3,'widthFix'])
Z(z[0])
Z([[7],[3,'wecomQRCode']])
Z([3,'tips'])
Z([3,'\n                        添加后可领旅行优惠券\n                    '])
Z([3,'hand-illustration'])
Z(z[56])
Z([3,'https://images3.c-ctrip.com/train/2022/app/8.56/zengzhang/zhuli/shou.png'])
Z([3,'card-xinke'])
Z([3,'card-xinke-hd'])
Z([3,'icon'])
Z([3,'https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/icon-vip.png'])
Z(z[19])
Z([[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Type']],[1,1]])
Z(z[6])
Z([a,[3,'新客专享'],[[6],[[7],[3,'RightsInfo']],[3,'Name']]])
Z([3,'tag'])
Z([3,'ifont-lock'])
Z([a,[[2,'?:'],[[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Status']],[1,1]],[1,'已激活'],[[2,'?:'],[[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Status']],[1,0]],[1,'待激活'],[1,'已结束']]]])
Z([[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Type']],[1,2]])
Z(z[6])
Z([a,[3,'学生专享'],z[71][2]])
Z(z[72])
Z(z[73])
Z([a,z[74][1]])
Z(z[22])
Z([a,[3,'价值'],z[29][3],[3,'元权益，限时免费']])
Z([3,'card-xinke-add'])
Z(z[6])
Z([a,[3,'满'],[[7],[3,'FreeActivateFriendsNumber']],[3,'人助力，即可激活']])
Z([[7],[3,'AssistedFriendsList']])
Z([3,'item'])
Z(z[33])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'PhotoUrl']],[1,'https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/avatar.png']])
Z(z[22])
Z([a,[[6],[[7],[3,'item']],[3,'NickName']]])
Z([[2,'?:'],[[7],[3,'AssistedFriendsList']],[[2,'-'],[[7],[3,'FreeActivateFriendsNumber']],[[6],[[7],[3,'AssistedFriendsList']],[3,'length']]],[[7],[3,'FreeActivateFriendsNumber']]])
Z([3,'showShareBoard'])
Z(z[87])
Z([3,''])
Z([3,'add'])
Z(z[22])
Z([3,'等待邀请'])
Z([3,'card-btn'])
Z(z[12])
Z(z[93])
Z([3,'btn-submit'])
Z([3,'分享激活'])
Z([[2,'&&'],[[7],[3,'loginFlag']],[[7],[3,'userInfo']]])
Z([3,'assistActivateButton'])
Z(z[102])
Z([3,'1'])
Z([3,'train_activevip_actbtn'])
Z([3,'testubt'])
Z([3,'一键帮TA激活'])
Z([[2,'!'],[[7],[3,'loginFlag']]])
Z([3,'loginAndAssist'])
Z(z[102])
Z(z[108])
Z(z[109])
Z(z[110])
Z([[2,'!'],[[7],[3,'userInfo']]])
Z(z[105])
Z(z[102])
Z([3,'3'])
Z(z[108])
Z(z[109])
Z(z[110])
Z([[7],[3,'prizeDesc']])
Z([3,'coupon-desc-text'])
Z([a,[[7],[3,'prizeDesc']]])
Z(z[12])
Z([3,'card-box'])
Z(z[64])
Z(z[65])
Z(z[66])
Z(z[67])
Z(z[19])
Z(z[6])
Z([a,z[71][2],[3,'\n                            ']])
Z(z[72])
Z([[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Status']],[1,1]])
Z([3,'ifont-radio'])
Z([a,z[74][1]])
Z(z[22])
Z([a,z[82][1],z[29][3],z[82][3]])
Z(z[137])
Z([3,'card-xinke-frd'])
Z(z[86])
Z(z[87])
Z(z[33])
Z(z[89])
Z([[6],[[7],[3,'AssistedFriendsList']],[3,'length']])
Z(z[22])
Z([3,'确认过眼神，是帮我激活的人'])
Z(z[137])
Z([3,'card-xinke-info'])
Z(z[6])
Z([3,'本单已升至 '])
Z([3,'tgold'])
Z([3,'VIP'])
Z([3,' 抢票'])
Z(z[22])
Z([3,'点击按钮，可继续分享特权给好友哦'])
Z([[2,'||'],[[2,'=='],[[6],[[7],[3,'RightsInfo']],[3,'Status']],[1,2]],[[2,'!=='],[[7],[3,'GrabOrderStatus']],[1,0]]])
Z(z[152])
Z(z[6])
Z([3,'本轮抢票已结束'])
Z(z[22])
Z(z[159])
Z(z[99])
Z([3,'buyTicket'])
Z(z[102])
Z([3,'train_buyticket_hpbtn'])
Z([3,'去购票'])
Z([3,'btn-share'])
Z(z[95])
Z([3,'right'])
Z([3,'share'])
Z([3,'分享特权给好友'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'newUserFlag']],[[2,'==='],[[6],[[7],[3,'newCustomerRightInfo']],[3,'RightType']],[1,1]]],[[6],[[7],[3,'newCustomerRightInfo']],[3,'IsHaveRights']]],[[6],[[6],[[7],[3,'newCustomerRightInfo']],[3,'RightList']],[3,'length']]])
Z([3,'card-box new-user-card-box'])
Z([3,'card-equity'])
Z([3,'ticket-container'])
Z([[6],[[7],[3,'newCustomerRightInfo']],[3,'RightList']])
Z([3,'onClickGoToTrainActivity'])
Z([3,'ticket-box'])
Z([[7],[3,'item']])
Z([3,'ticket-box-left'])
Z([3,'ticket-tip'])
Z([a,[3,'\n                                '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'item']],[3,'Type']],[1,3]],[1,'需助力解锁'],[1,'已到账']],z[135][2]])
Z([3,'ticket-price'])
Z([3,'num'])
Z([a,[[6],[[7],[3,'item']],[3,'Price']]])
Z(z[29][4])
Z([3,'ticket-box-right'])
Z([3,'ticket-name'])
Z([a,[[6],[[7],[3,'item']],[3,'Name']]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'Type']],[1,3]])
Z([3,'ifont-arr'])
Z([3,'ticket-desc'])
Z([a,[[6],[[7],[3,'item']],[3,'DescV2']]])
Z(z[99])
Z(z[167])
Z(z[102])
Z([3,'train_activevip_hptbtn'])
Z(z[170])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'newUserFlag']],[[2,'==='],[[6],[[7],[3,'newCustomerRightInfo']],[3,'RightType']],[1,0]]],[[6],[[7],[3,'newCustomerRightInfo']],[3,'IsHaveRights']]],[[6],[[6],[[7],[3,'newCustomerRightInfo']],[3,'RightList']],[3,'length']]])
Z(z[128])
Z(z[178])
Z([3,'card-equity-hd'])
Z([3,'htit'])
Z([3,'您已领取\n                        '])
Z(z[155])
Z([a,[3,'¥'],[[6],[[7],[3,'newCustomerRightInfo']],[3,'OriginPrice']]])
Z([3,' 特权礼包'])
Z([3,'card-equity-bd'])
Z(z[180])
Z([3,'toRightDetailPage'])
Z(z[87])
Z([[6],[[7],[3,'item']],[3,'JumpUrl']])
Z(z[72])
Z([a,z[82][1],z[189][1],z[29][4]])
Z(z[66])
Z([[6],[[7],[3,'item']],[3,'IconUrl']])
Z(z[6])
Z([a,z[193][1]])
Z(z[22])
Z([a,[[6],[[7],[3,'item']],[3,'Desc']]])
Z([3,'ifont-detail'])
Z(z[99])
Z(z[167])
Z(z[102])
Z(z[201])
Z(z[170])
Z([[2,'&&'],[[7],[3,'otherRightsInfoForCoupon']],[[2,'=='],[[6],[[7],[3,'otherRightsInfoForCoupon']],[3,'Type']],[1,1]]])
Z(z[128])
Z([3,'card-book'])
Z(z[6])
Z([3,'恭喜您！获得一张优惠券'])
Z([3,'card-coupon-desc'])
Z([3,'coupon-bd'])
Z([3,'coupon-left'])
Z([3,'coupon-left-price'])
Z([a,[3,'\n                        '],[[6],[[7],[3,'otherRightsInfoForCoupon']],[3,'OriginPrice']]])
Z(z[29][4])
Z([3,'coupon-right'])
Z([3,'coupon-right-txts'])
Z([3,'txts-title'])
Z([a,[[6],[[7],[3,'otherRightsInfoForCoupon']],[3,'Name']],z[186][1]])
Z([3,'showCouponDoc'])
Z([3,'icon-doc'])
Z([3,'https://images3.c-ctrip.com/train/2021/app/V8.44/xiaochengxu/quanyifenxiang/ic-tubiao.png'])
Z([3,'txts-date'])
Z([a,[[7],[3,'expiredTime']],[3,'前有效']])
Z(z[99])
Z([3,'vipRightToBuy'])
Z(z[102])
Z(z[107])
Z(z[169])
Z(z[170])
Z(z[128])
Z(z[233])
Z(z[6])
Z([3,'轻松订旅行 就用携程小程序'])
Z(z[22])
Z([3,'买完票分享，还能领现金哦'])
Z(z[99])
Z(z[252])
Z(z[102])
Z([3,'2'])
Z(z[169])
Z(z[170])
Z([[6],[[7],[3,'rules']],[3,'length']])
Z([3,'white-box rule-box'])
Z(z[6])
Z([3,'活动规则'])
Z([[7],[3,'rules']])
Z(z[22])
Z([a,[[2,'+'],[[7],[3,'index']],[1,1]],[3,'.'],[[7],[3,'item']]])
Z([[7],[3,'showType']])
Z([3,'hideBackDrop'])
Z([3,'blackmask'])
Z([3,'pop-botm pop-share'])
Z(z[87])
Z([3,'logo'])
Z([3,'https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/icon-wechat.png'])
Z(z[22])
Z([3,'微信好友'])
Z(z[87])
Z(z[281])
Z([3,'https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/icon-pyq.png'])
Z(z[22])
Z([3,'朋友圈'])
Z([[2,'=='],[[7],[3,'showType']],[1,'newCustomerRight']])
Z([3,'pop-mid pop-equity'])
Z(z[178])
Z(z[206])
Z([3,'top'])
Z(z[22])
Z([3,'助力成功'])
Z(z[6])
Z([3,'送您 '])
Z(z[155])
Z([a,z[210][1],z[210][2]])
Z([3,' 特权礼包，请笑纳'])
Z(z[212])
Z(z[180])
Z(z[214])
Z(z[87])
Z(z[216])
Z(z[72])
Z([a,z[82][1],z[189][1],z[29][4]])
Z(z[66])
Z(z[220])
Z(z[6])
Z([a,z[193][1]])
Z(z[22])
Z([a,z[224][1]])
Z(z[225])
Z(z[99])
Z(z[167])
Z([3,'btn-submit breathe'])
Z([3,'train_activevip_newbiebtn'])
Z([3,'限时免费领取'])
Z(z[277])
Z([3,'ifont-closed'])
Z([[2,'=='],[[7],[3,'showType']],[1,'assistSuccess']])
Z([3,'pop-mid pop-suc'])
Z([3,'card-suc'])
Z(z[6])
Z(z[296])
Z([3,'card-suc-coupon'])
Z(z[66])
Z([3,'https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/icon-ctrip.png'])
Z(z[19])
Z(z[41])
Z(z[260])
Z(z[22])
Z(z[262])
Z(z[99])
Z(z[167])
Z(z[318])
Z(z[169])
Z(z[170])
Z(z[277])
Z(z[322])
Z([[2,'=='],[[7],[3,'showType']],[1,'receiveFail']])
Z(z[324])
Z(z[325])
Z(z[6])
Z([3,'您已是火车票老用户，无法领取新客特权哦'])
Z(z[328])
Z(z[66])
Z(z[330])
Z(z[19])
Z(z[41])
Z(z[260])
Z(z[22])
Z(z[262])
Z(z[99])
Z(z[167])
Z(z[318])
Z(z[169])
Z(z[170])
Z(z[277])
Z(z[322])
Z([[2,'=='],[[7],[3,'showType']],[1,'userInfo']])
Z([3,'pop-mid pop-liuming active'])
Z(z[233])
Z(z[6])
Z([3,'做好事要留名'])
Z(z[22])
Z([3,'是否告诉好友你是谁?'])
Z(z[99])
Z([3,'getUserProfileAndAssist'])
Z(z[102])
Z(z[95])
Z([3,'告诉TA'])
Z([3,'doAssist'])
Z(z[322])
Z([a,[3,'share-box '],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'shareBoard']],[1,'active'],[1,'']]])
Z(z[48])
Z([3,'邀请好友帮助力'])
Z([3,'share-btn'])
Z([3,'noop'])
Z([3,'wx'])
Z([3,'c_train_wx_activation_share2group'])
Z(z[174])
Z([3,'shareMoments'])
Z([3,'pyqs'])
Z([3,'c_train_wx_activation_share2moments'])
Z([[2,'=='],[[7],[3,'showType']],[1,'momentsPost']])
Z(z[277])
Z(z[381])
Z([3,'share-image'])
Z([3,'354'])
Z([[7],[3,'canvasBg']])
Z([3,'300'])
Z([3,'onSharePictureFailAward'])
Z([3,'onSharePictureSaveAward'])
Z([3,'onSharePictureSuccessAward'])
Z([3,'https://images3.c-ctrip.com/train/app/827/qiangpiao/xcx/BT_baocun.png'])
Z([[7],[3,'qrcodePath']])
Z([3,'88'])
Z([3,'191'])
Z([3,'252'])
Z([a,[3,'coupon-box '],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'couponDialog']],[1,'active'],[1,'']]])
Z(z[48])
Z(z[277])
Z([3,'ifont-closed-line'])
Z([3,'优惠券规则'])
Z([3,'coupon-rule'])
Z(z[87])
Z([3,'此优惠券可用于抵扣携程预订国内火车票代购订单（12306预订除外）；'])
Z(z[87])
Z([3,'优惠券仅限购买套餐的用户使用，仅抵扣套餐金额部分，最高抵扣3元；'])
Z(z[87])
Z([3,'购买保险不可使用此券；'])
Z(z[87])
Z([3,'有效期内每张优惠券仅限使用一次，不能与其他优惠同享；'])
Z(z[87])
Z([3,'使用优惠券的订单超时未支付或购票失败，优惠券将作废；若产生退票或改签，手续费将从实际支付金额中扣减，优惠券不予退回；'])
Z(z[87])
Z([3,'优惠券自领取之日起30天有效；'])
Z(z[87])
Z([3,'如发现恶意盗刷优惠券等行为，携程有权收回该行为涉及的优惠券。'])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_0_2
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_0=true;
var x=['./pages/train/2020cashback/canvas-image/canvas-image.wxml','./pages/train/activation/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_0_1()
var cI=_n('view')
_rz(z,cI,'class',0,e,s,gg)
var oJ=_mz(z,'canvas',['canvasId',1,'catchtap',1,'class',2,'style',3],[],e,s,gg)
_(cI,oJ)
_(r,cI)
var lK=_mz(z,'button',['catchtap',5,'class',1,'hidden',2,'style',3],[],e,s,gg)
var aL=_oz(z,9,e,s,gg)
_(lK,aL)
_(r,lK)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
var m1=function(e,s,r,gg){
var z=gz$gwx45_XC_0_2()
var cT=_n('perinfo-protect-float')
_rz(z,cT,'forceExitMiniapp',0,e,s,gg)
_(r,cT)
var hU=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,3,e,s,gg)){oV.wxVkey=1
var cW=_mz(z,'text',['bindtap',4,'class',1],[],e,s,gg)
_(oV,cW)
}
var oX=_n('view')
_rz(z,oX,'class',6,e,s,gg)
var lY=_oz(z,7,e,s,gg)
_(oX,lY)
_(hU,oX)
oV.wxXCkey=1
_(r,hU)
var aZ=_mz(z,'scroll-view',['bindscroll',8,'class',1,'scrollY',2,'style',3],[],e,s,gg)
var t1=_v()
_(aZ,t1)
if(_oz(z,12,e,s,gg)){t1.wxVkey=1
var e2=_mz(z,'view',['class',13,'style',1],[],e,s,gg)
var b3=_n('view')
_rz(z,b3,'class',15,e,s,gg)
var o4=_n('view')
_rz(z,o4,'class',16,e,s,gg)
var x5=_n('icon')
_rz(z,x5,'class',17,e,s,gg)
_(o4,x5)
var o6=_n('icon')
_rz(z,o6,'class',18,e,s,gg)
_(o4,o6)
_(b3,o4)
var f7=_n('view')
_rz(z,f7,'class',19,e,s,gg)
var h9=_n('view')
_rz(z,h9,'class',20,e,s,gg)
_(f7,h9)
var c8=_v()
_(f7,c8)
if(_oz(z,21,e,s,gg)){c8.wxVkey=1
var o0=_n('view')
_rz(z,o0,'class',22,e,s,gg)
var cAB=_oz(z,23,e,s,gg)
_(o0,cAB)
_(c8,o0)
}
c8.wxXCkey=1
_(b3,f7)
_(e2,b3)
_(t1,e2)
}
else{t1.wxVkey=2
var oBB=_mz(z,'view',['class',24,'style',1],[],e,s,gg)
var lCB=_n('view')
_rz(z,lCB,'class',26,e,s,gg)
var aDB=_n('view')
_rz(z,aDB,'class',27,e,s,gg)
_(lCB,aDB)
var tEB=_n('view')
_rz(z,tEB,'class',28,e,s,gg)
var eFB=_oz(z,29,e,s,gg)
_(tEB,eFB)
_(lCB,tEB)
_(oBB,lCB)
_(t1,oBB)
}
var bGB=_n('view')
_rz(z,bGB,'class',30,e,s,gg)
var oHB=_v()
_(bGB,oHB)
if(_oz(z,31,e,s,gg)){oHB.wxVkey=1
var fKB=_n('view')
_rz(z,fKB,'class',32,e,s,gg)
var hMB=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(fKB,hMB)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,35,e,s,gg)){cLB.wxVkey=1
var oNB=_n('view')
_rz(z,oNB,'class',36,e,s,gg)
var cOB=_oz(z,37,e,s,gg)
_(oNB,cOB)
_(cLB,oNB)
}
else if(_oz(z,38,e,s,gg)){cLB.wxVkey=2
var oPB=_n('view')
_rz(z,oPB,'class',39,e,s,gg)
var lQB=_oz(z,40,e,s,gg)
_(oPB,lQB)
var aRB=_n('text')
_rz(z,aRB,'class',41,e,s,gg)
var tSB=_oz(z,42,e,s,gg)
_(aRB,tSB)
_(oPB,aRB)
var eTB=_oz(z,43,e,s,gg)
_(oPB,eTB)
_(cLB,oPB)
}
cLB.wxXCkey=1
_(oHB,fKB)
}
var xIB=_v()
_(bGB,xIB)
if(_oz(z,44,e,s,gg)){xIB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',45,e,s,gg)
var oVB=_v()
_(bUB,oVB)
if(_oz(z,46,e,s,gg)){oVB.wxVkey=1
var xWB=_n('view')
_rz(z,xWB,'class',47,e,s,gg)
var oXB=_n('view')
_rz(z,oXB,'class',48,e,s,gg)
var fYB=_oz(z,49,e,s,gg)
_(oXB,fYB)
_(xWB,oXB)
var cZB=_n('view')
_rz(z,cZB,'class',50,e,s,gg)
var h1B=_oz(z,51,e,s,gg)
_(cZB,h1B)
_(xWB,cZB)
var o2B=_mz(z,'image',['bindtouchend',52,'bindtouchmove',1,'bindtouchstart',2,'class',3,'mode',4,'showMenuByLongpress',5,'src',6],[],e,s,gg)
_(xWB,o2B)
var c3B=_n('view')
_rz(z,c3B,'class',59,e,s,gg)
var o4B=_oz(z,60,e,s,gg)
_(c3B,o4B)
_(xWB,c3B)
var l5B=_mz(z,'image',['class',61,'mode',1,'src',2],[],e,s,gg)
_(xWB,l5B)
_(oVB,xWB)
}
else{oVB.wxVkey=2
var a6B=_n('view')
_rz(z,a6B,'class',64,e,s,gg)
var t7B=_n('view')
_rz(z,t7B,'class',65,e,s,gg)
var e8B=_mz(z,'image',['class',66,'src',1],[],e,s,gg)
_(t7B,e8B)
var b9B=_n('view')
_rz(z,b9B,'class',68,e,s,gg)
var o0B=_v()
_(b9B,o0B)
if(_oz(z,69,e,s,gg)){o0B.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',70,e,s,gg)
var fCC=_oz(z,71,e,s,gg)
_(oBC,fCC)
var cDC=_n('view')
_rz(z,cDC,'class',72,e,s,gg)
var hEC=_n('text')
_rz(z,hEC,'class',73,e,s,gg)
_(cDC,hEC)
var oFC=_oz(z,74,e,s,gg)
_(cDC,oFC)
_(oBC,cDC)
_(o0B,oBC)
}
var xAC=_v()
_(b9B,xAC)
if(_oz(z,75,e,s,gg)){xAC.wxVkey=1
var cGC=_n('view')
_rz(z,cGC,'class',76,e,s,gg)
var oHC=_oz(z,77,e,s,gg)
_(cGC,oHC)
var lIC=_n('view')
_rz(z,lIC,'class',78,e,s,gg)
var aJC=_n('text')
_rz(z,aJC,'class',79,e,s,gg)
_(lIC,aJC)
var tKC=_oz(z,80,e,s,gg)
_(lIC,tKC)
_(cGC,lIC)
_(xAC,cGC)
}
var eLC=_n('view')
_rz(z,eLC,'class',81,e,s,gg)
var bMC=_oz(z,82,e,s,gg)
_(eLC,bMC)
_(b9B,eLC)
o0B.wxXCkey=1
xAC.wxXCkey=1
_(t7B,b9B)
_(a6B,t7B)
var oNC=_n('view')
_rz(z,oNC,'class',83,e,s,gg)
var xOC=_n('view')
_rz(z,xOC,'class',84,e,s,gg)
var oPC=_oz(z,85,e,s,gg)
_(xOC,oPC)
_(oNC,xOC)
var fQC=_v()
_(oNC,fQC)
var cRC=function(oTC,hSC,cUC,gg){
var lWC=_n('view')
_rz(z,lWC,'class',87,oTC,hSC,gg)
var aXC=_mz(z,'image',['class',88,'src',1],[],oTC,hSC,gg)
_(lWC,aXC)
var tYC=_n('view')
_rz(z,tYC,'class',90,oTC,hSC,gg)
var eZC=_oz(z,91,oTC,hSC,gg)
_(tYC,eZC)
_(lWC,tYC)
_(cUC,lWC)
return cUC
}
fQC.wxXCkey=2
_2z(z,86,cRC,e,s,gg,fQC,'item','index','')
var b1C=_v()
_(oNC,b1C)
var o2C=function(o4C,x3C,f5C,gg){
var h7C=_mz(z,'button',['bindtap',93,'class',1,'data-ubt-key',2],[],o4C,x3C,gg)
var o8C=_n('view')
_rz(z,o8C,'class',96,o4C,x3C,gg)
_(h7C,o8C)
var c9C=_n('view')
_rz(z,c9C,'class',97,o4C,x3C,gg)
var o0C=_oz(z,98,o4C,x3C,gg)
_(c9C,o0C)
_(h7C,c9C)
_(f5C,h7C)
return f5C
}
b1C.wxXCkey=2
_2z(z,92,o2C,e,s,gg,b1C,'item','index','')
_(a6B,oNC)
_(oVB,a6B)
var lAD=_n('view')
_rz(z,lAD,'class',99,e,s,gg)
var aBD=_v()
_(lAD,aBD)
if(_oz(z,100,e,s,gg)){aBD.wxVkey=1
var eDD=_mz(z,'button',['bindtap',101,'class',1],[],e,s,gg)
var bED=_oz(z,103,e,s,gg)
_(eDD,bED)
_(aBD,eDD)
}
else{aBD.wxVkey=2
var oFD=_v()
_(aBD,oFD)
if(_oz(z,104,e,s,gg)){oFD.wxVkey=1
var xGD=_mz(z,'button',['bindtap',105,'class',1,'data-bindtype',2,'data-ubt-key',3],[],e,s,gg)
var oHD=_n('view')
_rz(z,oHD,'bindtap',109,e,s,gg)
var fID=_oz(z,110,e,s,gg)
_(oHD,fID)
_(xGD,oHD)
_(oFD,xGD)
}
else if(_oz(z,111,e,s,gg)){oFD.wxVkey=2
var cJD=_mz(z,'button',['bindtap',112,'class',1,'data-ubt-key',2],[],e,s,gg)
var hKD=_n('view')
_rz(z,hKD,'bindtap',115,e,s,gg)
var oLD=_oz(z,116,e,s,gg)
_(hKD,oLD)
_(cJD,hKD)
_(oFD,cJD)
}
else if(_oz(z,117,e,s,gg)){oFD.wxVkey=3
var cMD=_mz(z,'button',['bindtap',118,'class',1,'data-bindtype',2,'data-ubt-key',3],[],e,s,gg)
var oND=_n('view')
_rz(z,oND,'bindtap',122,e,s,gg)
var lOD=_oz(z,123,e,s,gg)
_(oND,lOD)
_(cMD,oND)
_(oFD,cMD)
}
oFD.wxXCkey=1
}
var tCD=_v()
_(lAD,tCD)
if(_oz(z,124,e,s,gg)){tCD.wxVkey=1
var aPD=_n('view')
_rz(z,aPD,'class',125,e,s,gg)
var tQD=_n('text')
var eRD=_oz(z,126,e,s,gg)
_(tQD,eRD)
_(aPD,tQD)
_(tCD,aPD)
}
aBD.wxXCkey=1
tCD.wxXCkey=1
_(oVB,lAD)
}
oVB.wxXCkey=1
_(xIB,bUB)
}
else if(_oz(z,127,e,s,gg)){xIB.wxVkey=2
var bSD=_n('view')
_rz(z,bSD,'class',128,e,s,gg)
var oTD=_n('view')
_rz(z,oTD,'class',129,e,s,gg)
var fWD=_n('view')
_rz(z,fWD,'class',130,e,s,gg)
var cXD=_mz(z,'image',['class',131,'src',1],[],e,s,gg)
_(fWD,cXD)
var hYD=_n('view')
_rz(z,hYD,'class',133,e,s,gg)
var oZD=_n('view')
_rz(z,oZD,'class',134,e,s,gg)
var c1D=_oz(z,135,e,s,gg)
_(oZD,c1D)
var o2D=_n('view')
_rz(z,o2D,'class',136,e,s,gg)
var l3D=_v()
_(o2D,l3D)
if(_oz(z,137,e,s,gg)){l3D.wxVkey=1
var a4D=_n('text')
_rz(z,a4D,'class',138,e,s,gg)
_(l3D,a4D)
}
var t5D=_oz(z,139,e,s,gg)
_(o2D,t5D)
l3D.wxXCkey=1
_(oZD,o2D)
_(hYD,oZD)
var e6D=_n('view')
_rz(z,e6D,'class',140,e,s,gg)
var b7D=_oz(z,141,e,s,gg)
_(e6D,b7D)
_(hYD,e6D)
_(fWD,hYD)
_(oTD,fWD)
var xUD=_v()
_(oTD,xUD)
if(_oz(z,142,e,s,gg)){xUD.wxVkey=1
var o8D=_n('view')
_rz(z,o8D,'class',143,e,s,gg)
var o0D=_v()
_(o8D,o0D)
var fAE=function(hCE,cBE,oDE,gg){
var oFE=_n('view')
_rz(z,oFE,'class',145,hCE,cBE,gg)
var lGE=_mz(z,'image',['class',146,'src',1],[],hCE,cBE,gg)
_(oFE,lGE)
_(oDE,oFE)
return oDE
}
o0D.wxXCkey=2
_2z(z,144,fAE,e,s,gg,o0D,'item','index','')
var x9D=_v()
_(o8D,x9D)
if(_oz(z,148,e,s,gg)){x9D.wxVkey=1
var aHE=_n('view')
_rz(z,aHE,'class',149,e,s,gg)
var tIE=_oz(z,150,e,s,gg)
_(aHE,tIE)
_(x9D,aHE)
}
x9D.wxXCkey=1
_(xUD,o8D)
}
var oVD=_v()
_(oTD,oVD)
if(_oz(z,151,e,s,gg)){oVD.wxVkey=1
var eJE=_n('view')
_rz(z,eJE,'class',152,e,s,gg)
var bKE=_n('view')
_rz(z,bKE,'class',153,e,s,gg)
var oLE=_oz(z,154,e,s,gg)
_(bKE,oLE)
var xME=_n('text')
_rz(z,xME,'class',155,e,s,gg)
var oNE=_oz(z,156,e,s,gg)
_(xME,oNE)
_(bKE,xME)
var fOE=_oz(z,157,e,s,gg)
_(bKE,fOE)
_(eJE,bKE)
var cPE=_n('view')
_rz(z,cPE,'class',158,e,s,gg)
var hQE=_oz(z,159,e,s,gg)
_(cPE,hQE)
_(eJE,cPE)
_(oVD,eJE)
}
else if(_oz(z,160,e,s,gg)){oVD.wxVkey=2
var oRE=_n('view')
_rz(z,oRE,'class',161,e,s,gg)
var cSE=_n('view')
_rz(z,cSE,'class',162,e,s,gg)
var oTE=_oz(z,163,e,s,gg)
_(cSE,oTE)
_(oRE,cSE)
var lUE=_n('view')
_rz(z,lUE,'class',164,e,s,gg)
var aVE=_oz(z,165,e,s,gg)
_(lUE,aVE)
_(oRE,lUE)
_(oVD,oRE)
}
xUD.wxXCkey=1
oVD.wxXCkey=1
_(bSD,oTD)
var tWE=_n('view')
_rz(z,tWE,'class',166,e,s,gg)
var eXE=_mz(z,'button',['bindtap',167,'class',1,'data-ubt-key',2],[],e,s,gg)
var bYE=_oz(z,170,e,s,gg)
_(eXE,bYE)
_(tWE,eXE)
var oZE=_mz(z,'button',['class',171,'data-ubt-key',1,'id',2,'openType',3],[],e,s,gg)
var x1E=_oz(z,175,e,s,gg)
_(oZE,x1E)
_(tWE,oZE)
_(bSD,tWE)
_(xIB,bSD)
}
else if(_oz(z,176,e,s,gg)){xIB.wxVkey=3
var o2E=_n('view')
_rz(z,o2E,'class',177,e,s,gg)
var f3E=_n('view')
_rz(z,f3E,'class',178,e,s,gg)
var c4E=_n('view')
_rz(z,c4E,'class',179,e,s,gg)
var h5E=_v()
_(c4E,h5E)
var o6E=function(o8E,c7E,l9E,gg){
var tAF=_mz(z,'view',['bindtap',181,'class',1,'data-right-info',2],[],o8E,c7E,gg)
var eBF=_n('view')
_rz(z,eBF,'class',184,o8E,c7E,gg)
var bCF=_n('view')
_rz(z,bCF,'class',185,o8E,c7E,gg)
var oDF=_oz(z,186,o8E,c7E,gg)
_(bCF,oDF)
_(eBF,bCF)
var xEF=_n('view')
_rz(z,xEF,'class',187,o8E,c7E,gg)
var oFF=_n('text')
_rz(z,oFF,'class',188,o8E,c7E,gg)
var fGF=_oz(z,189,o8E,c7E,gg)
_(oFF,fGF)
_(xEF,oFF)
var cHF=_n('text')
var hIF=_oz(z,190,o8E,c7E,gg)
_(cHF,hIF)
_(xEF,cHF)
_(eBF,xEF)
_(tAF,eBF)
var oJF=_n('view')
_rz(z,oJF,'class',191,o8E,c7E,gg)
var cKF=_n('view')
_rz(z,cKF,'class',192,o8E,c7E,gg)
var lMF=_oz(z,193,o8E,c7E,gg)
_(cKF,lMF)
var oLF=_v()
_(cKF,oLF)
if(_oz(z,194,o8E,c7E,gg)){oLF.wxVkey=1
var aNF=_n('text')
_rz(z,aNF,'class',195,o8E,c7E,gg)
_(oLF,aNF)
}
oLF.wxXCkey=1
_(oJF,cKF)
var tOF=_n('view')
_rz(z,tOF,'class',196,o8E,c7E,gg)
var ePF=_oz(z,197,o8E,c7E,gg)
_(tOF,ePF)
_(oJF,tOF)
_(tAF,oJF)
_(l9E,tAF)
return l9E
}
h5E.wxXCkey=2
_2z(z,180,o6E,e,s,gg,h5E,'item','index','')
_(f3E,c4E)
_(o2E,f3E)
var bQF=_n('view')
_rz(z,bQF,'class',198,e,s,gg)
var oRF=_mz(z,'button',['bindtap',199,'class',1,'data-ubt-key',2],[],e,s,gg)
var xSF=_oz(z,202,e,s,gg)
_(oRF,xSF)
_(bQF,oRF)
_(o2E,bQF)
_(xIB,o2E)
}
else if(_oz(z,203,e,s,gg)){xIB.wxVkey=4
var oTF=_n('view')
_rz(z,oTF,'class',204,e,s,gg)
var fUF=_n('view')
_rz(z,fUF,'class',205,e,s,gg)
var cVF=_n('view')
_rz(z,cVF,'class',206,e,s,gg)
var hWF=_n('view')
_rz(z,hWF,'class',207,e,s,gg)
var oXF=_oz(z,208,e,s,gg)
_(hWF,oXF)
var cYF=_n('text')
_rz(z,cYF,'class',209,e,s,gg)
var oZF=_oz(z,210,e,s,gg)
_(cYF,oZF)
_(hWF,cYF)
var l1F=_oz(z,211,e,s,gg)
_(hWF,l1F)
_(cVF,hWF)
_(fUF,cVF)
var a2F=_n('view')
_rz(z,a2F,'class',212,e,s,gg)
var t3F=_v()
_(a2F,t3F)
var e4F=function(o6F,b5F,x7F,gg){
var f9F=_mz(z,'view',['bindtap',214,'class',1,'data-url',2],[],o6F,b5F,gg)
var c0F=_n('view')
_rz(z,c0F,'class',217,o6F,b5F,gg)
var hAG=_oz(z,218,o6F,b5F,gg)
_(c0F,hAG)
_(f9F,c0F)
var oBG=_mz(z,'image',['class',219,'src',1],[],o6F,b5F,gg)
_(f9F,oBG)
var cCG=_n('view')
_rz(z,cCG,'class',221,o6F,b5F,gg)
var oDG=_oz(z,222,o6F,b5F,gg)
_(cCG,oDG)
_(f9F,cCG)
var lEG=_n('view')
_rz(z,lEG,'class',223,o6F,b5F,gg)
var aFG=_oz(z,224,o6F,b5F,gg)
_(lEG,aFG)
var tGG=_n('text')
_rz(z,tGG,'class',225,o6F,b5F,gg)
_(lEG,tGG)
_(f9F,lEG)
_(x7F,f9F)
return x7F
}
t3F.wxXCkey=2
_2z(z,213,e4F,e,s,gg,t3F,'item','index','')
_(fUF,a2F)
_(oTF,fUF)
var eHG=_n('view')
_rz(z,eHG,'class',226,e,s,gg)
var bIG=_mz(z,'button',['bindtap',227,'class',1,'data-ubt-key',2],[],e,s,gg)
var oJG=_oz(z,230,e,s,gg)
_(bIG,oJG)
_(eHG,bIG)
_(oTF,eHG)
_(xIB,oTF)
}
else if(_oz(z,231,e,s,gg)){xIB.wxVkey=5
var xKG=_n('view')
_rz(z,xKG,'class',232,e,s,gg)
var oLG=_n('view')
_rz(z,oLG,'class',233,e,s,gg)
var fMG=_n('view')
_rz(z,fMG,'class',234,e,s,gg)
var cNG=_oz(z,235,e,s,gg)
_(fMG,cNG)
_(oLG,fMG)
var hOG=_n('view')
_rz(z,hOG,'class',236,e,s,gg)
var oPG=_n('view')
_rz(z,oPG,'class',237,e,s,gg)
var cQG=_n('view')
_rz(z,cQG,'class',238,e,s,gg)
var oRG=_n('view')
_rz(z,oRG,'class',239,e,s,gg)
var lSG=_oz(z,240,e,s,gg)
_(oRG,lSG)
var aTG=_n('text')
var tUG=_oz(z,241,e,s,gg)
_(aTG,tUG)
_(oRG,aTG)
_(cQG,oRG)
_(oPG,cQG)
var eVG=_n('view')
_rz(z,eVG,'class',242,e,s,gg)
var bWG=_n('view')
_rz(z,bWG,'class',243,e,s,gg)
var oXG=_n('view')
_rz(z,oXG,'class',244,e,s,gg)
var xYG=_oz(z,245,e,s,gg)
_(oXG,xYG)
var oZG=_mz(z,'image',['bindtap',246,'class',1,'src',2],[],e,s,gg)
_(oXG,oZG)
_(bWG,oXG)
var f1G=_n('view')
_rz(z,f1G,'class',249,e,s,gg)
var c2G=_oz(z,250,e,s,gg)
_(f1G,c2G)
_(bWG,f1G)
_(eVG,bWG)
_(oPG,eVG)
_(hOG,oPG)
_(oLG,hOG)
_(xKG,oLG)
var h3G=_n('view')
_rz(z,h3G,'class',251,e,s,gg)
var o4G=_mz(z,'button',['bindtap',252,'class',1,'data-buytype',2,'data-ubt-key',3],[],e,s,gg)
var c5G=_oz(z,256,e,s,gg)
_(o4G,c5G)
_(h3G,o4G)
_(xKG,h3G)
_(xIB,xKG)
}
else{xIB.wxVkey=6
var o6G=_n('view')
_rz(z,o6G,'class',257,e,s,gg)
var l7G=_n('view')
_rz(z,l7G,'class',258,e,s,gg)
var a8G=_n('view')
_rz(z,a8G,'class',259,e,s,gg)
var t9G=_oz(z,260,e,s,gg)
_(a8G,t9G)
_(l7G,a8G)
var e0G=_n('view')
_rz(z,e0G,'class',261,e,s,gg)
var bAH=_oz(z,262,e,s,gg)
_(e0G,bAH)
_(l7G,e0G)
_(o6G,l7G)
var oBH=_n('view')
_rz(z,oBH,'class',263,e,s,gg)
var xCH=_mz(z,'button',['bindtap',264,'class',1,'data-buytype',2,'data-ubt-key',3],[],e,s,gg)
var oDH=_oz(z,268,e,s,gg)
_(xCH,oDH)
_(oBH,xCH)
_(o6G,oBH)
_(xIB,o6G)
}
var oJB=_v()
_(bGB,oJB)
if(_oz(z,269,e,s,gg)){oJB.wxVkey=1
var fEH=_n('view')
_rz(z,fEH,'class',270,e,s,gg)
var cFH=_n('view')
_rz(z,cFH,'class',271,e,s,gg)
var hGH=_oz(z,272,e,s,gg)
_(cFH,hGH)
_(fEH,cFH)
var oHH=_v()
_(fEH,oHH)
var cIH=function(lKH,oJH,aLH,gg){
var eNH=_n('view')
_rz(z,eNH,'class',274,lKH,oJH,gg)
var bOH=_oz(z,275,lKH,oJH,gg)
_(eNH,bOH)
_(aLH,eNH)
return aLH
}
oHH.wxXCkey=2
_2z(z,273,cIH,e,s,gg,oHH,'item','index','')
_(oJB,fEH)
}
oHB.wxXCkey=1
xIB.wxXCkey=1
oJB.wxXCkey=1
_(aZ,bGB)
t1.wxXCkey=1
_(r,aZ)
var eN=_v()
_(r,eN)
if(_oz(z,276,e,s,gg)){eN.wxVkey=1
var oPH=_mz(z,'view',['bindtap',277,'class',1],[],e,s,gg)
_(eN,oPH)
}
var xQH=_mz(z,'view',['hidden',-1,'class',279],[],e,s,gg)
var oRH=_n('view')
_rz(z,oRH,'class',280,e,s,gg)
var fSH=_mz(z,'image',['class',281,'src',1],[],e,s,gg)
_(oRH,fSH)
var cTH=_n('view')
_rz(z,cTH,'class',283,e,s,gg)
var hUH=_oz(z,284,e,s,gg)
_(cTH,hUH)
_(oRH,cTH)
_(xQH,oRH)
var oVH=_n('view')
_rz(z,oVH,'class',285,e,s,gg)
var cWH=_mz(z,'image',['class',286,'src',1],[],e,s,gg)
_(oVH,cWH)
var oXH=_n('view')
_rz(z,oXH,'class',288,e,s,gg)
var lYH=_oz(z,289,e,s,gg)
_(oXH,lYH)
_(oVH,oXH)
_(xQH,oVH)
_(r,xQH)
var bO=_v()
_(r,bO)
if(_oz(z,290,e,s,gg)){bO.wxVkey=1
var aZH=_n('view')
_rz(z,aZH,'class',291,e,s,gg)
var t1H=_n('view')
_rz(z,t1H,'class',292,e,s,gg)
var e2H=_n('view')
_rz(z,e2H,'class',293,e,s,gg)
var b3H=_n('view')
_rz(z,b3H,'class',294,e,s,gg)
_(e2H,b3H)
var o4H=_n('view')
_rz(z,o4H,'class',295,e,s,gg)
var x5H=_oz(z,296,e,s,gg)
_(o4H,x5H)
_(e2H,o4H)
var o6H=_n('view')
_rz(z,o6H,'class',297,e,s,gg)
var f7H=_oz(z,298,e,s,gg)
_(o6H,f7H)
var c8H=_n('text')
_rz(z,c8H,'class',299,e,s,gg)
var h9H=_oz(z,300,e,s,gg)
_(c8H,h9H)
_(o6H,c8H)
var o0H=_oz(z,301,e,s,gg)
_(o6H,o0H)
_(e2H,o6H)
_(t1H,e2H)
var cAI=_n('view')
_rz(z,cAI,'class',302,e,s,gg)
var oBI=_v()
_(cAI,oBI)
var lCI=function(tEI,aDI,eFI,gg){
var oHI=_mz(z,'view',['bindtap',304,'class',1,'data-url',2],[],tEI,aDI,gg)
var xII=_n('view')
_rz(z,xII,'class',307,tEI,aDI,gg)
var oJI=_oz(z,308,tEI,aDI,gg)
_(xII,oJI)
_(oHI,xII)
var fKI=_mz(z,'image',['class',309,'src',1],[],tEI,aDI,gg)
_(oHI,fKI)
var cLI=_n('view')
_rz(z,cLI,'class',311,tEI,aDI,gg)
var hMI=_oz(z,312,tEI,aDI,gg)
_(cLI,hMI)
_(oHI,cLI)
var oNI=_n('view')
_rz(z,oNI,'class',313,tEI,aDI,gg)
var cOI=_oz(z,314,tEI,aDI,gg)
_(oNI,cOI)
var oPI=_n('text')
_rz(z,oPI,'class',315,tEI,aDI,gg)
_(oNI,oPI)
_(oHI,oNI)
_(eFI,oHI)
return eFI
}
oBI.wxXCkey=2
_2z(z,303,lCI,e,s,gg,oBI,'item','index','')
_(t1H,cAI)
_(aZH,t1H)
var lQI=_n('view')
_rz(z,lQI,'class',316,e,s,gg)
var aRI=_mz(z,'button',['bindtap',317,'class',1,'data-ubt-key',2],[],e,s,gg)
var tSI=_oz(z,320,e,s,gg)
_(aRI,tSI)
_(lQI,aRI)
_(aZH,lQI)
var eTI=_mz(z,'view',['bindtap',321,'class',1],[],e,s,gg)
_(aZH,eTI)
_(bO,aZH)
}
var oP=_v()
_(r,oP)
if(_oz(z,323,e,s,gg)){oP.wxVkey=1
var bUI=_n('view')
_rz(z,bUI,'class',324,e,s,gg)
var oVI=_n('view')
_rz(z,oVI,'class',325,e,s,gg)
var xWI=_n('view')
_rz(z,xWI,'class',326,e,s,gg)
var oXI=_oz(z,327,e,s,gg)
_(xWI,oXI)
_(oVI,xWI)
var fYI=_n('view')
_rz(z,fYI,'class',328,e,s,gg)
var cZI=_mz(z,'image',['class',329,'src',1],[],e,s,gg)
_(fYI,cZI)
var h1I=_n('view')
_rz(z,h1I,'class',331,e,s,gg)
var o2I=_n('view')
_rz(z,o2I,'class',332,e,s,gg)
var c3I=_oz(z,333,e,s,gg)
_(o2I,c3I)
_(h1I,o2I)
var o4I=_n('view')
_rz(z,o4I,'class',334,e,s,gg)
var l5I=_oz(z,335,e,s,gg)
_(o4I,l5I)
_(h1I,o4I)
_(fYI,h1I)
_(oVI,fYI)
_(bUI,oVI)
var a6I=_n('view')
_rz(z,a6I,'class',336,e,s,gg)
var t7I=_mz(z,'button',['bindtap',337,'class',1,'data-ubt-key',2],[],e,s,gg)
var e8I=_oz(z,340,e,s,gg)
_(t7I,e8I)
_(a6I,t7I)
_(bUI,a6I)
var b9I=_mz(z,'view',['bindtap',341,'class',1],[],e,s,gg)
_(bUI,b9I)
_(oP,bUI)
}
var xQ=_v()
_(r,xQ)
if(_oz(z,343,e,s,gg)){xQ.wxVkey=1
var o0I=_n('view')
_rz(z,o0I,'class',344,e,s,gg)
var xAJ=_n('view')
_rz(z,xAJ,'class',345,e,s,gg)
var oBJ=_n('view')
_rz(z,oBJ,'class',346,e,s,gg)
var fCJ=_oz(z,347,e,s,gg)
_(oBJ,fCJ)
_(xAJ,oBJ)
var cDJ=_n('view')
_rz(z,cDJ,'class',348,e,s,gg)
var hEJ=_mz(z,'image',['class',349,'src',1],[],e,s,gg)
_(cDJ,hEJ)
var oFJ=_n('view')
_rz(z,oFJ,'class',351,e,s,gg)
var cGJ=_n('view')
_rz(z,cGJ,'class',352,e,s,gg)
var oHJ=_oz(z,353,e,s,gg)
_(cGJ,oHJ)
_(oFJ,cGJ)
var lIJ=_n('view')
_rz(z,lIJ,'class',354,e,s,gg)
var aJJ=_oz(z,355,e,s,gg)
_(lIJ,aJJ)
_(oFJ,lIJ)
_(cDJ,oFJ)
_(xAJ,cDJ)
_(o0I,xAJ)
var tKJ=_n('view')
_rz(z,tKJ,'class',356,e,s,gg)
var eLJ=_mz(z,'button',['bindtap',357,'class',1,'data-ubt-key',2],[],e,s,gg)
var bMJ=_oz(z,360,e,s,gg)
_(eLJ,bMJ)
_(tKJ,eLJ)
_(o0I,tKJ)
var oNJ=_mz(z,'view',['bindtap',361,'class',1],[],e,s,gg)
_(o0I,oNJ)
_(xQ,o0I)
}
var oR=_v()
_(r,oR)
if(_oz(z,363,e,s,gg)){oR.wxVkey=1
var xOJ=_n('view')
_rz(z,xOJ,'class',364,e,s,gg)
var oPJ=_n('view')
_rz(z,oPJ,'class',365,e,s,gg)
var fQJ=_n('view')
_rz(z,fQJ,'class',366,e,s,gg)
var cRJ=_oz(z,367,e,s,gg)
_(fQJ,cRJ)
_(oPJ,fQJ)
var hSJ=_n('view')
_rz(z,hSJ,'class',368,e,s,gg)
var oTJ=_oz(z,369,e,s,gg)
_(hSJ,oTJ)
_(oPJ,hSJ)
_(xOJ,oPJ)
var cUJ=_n('view')
_rz(z,cUJ,'class',370,e,s,gg)
var oVJ=_mz(z,'button',['bindtap',371,'class',1,'data-ubt-key',2],[],e,s,gg)
var lWJ=_oz(z,374,e,s,gg)
_(oVJ,lWJ)
_(cUJ,oVJ)
_(xOJ,cUJ)
var aXJ=_mz(z,'view',['bindtap',375,'class',1],[],e,s,gg)
_(xOJ,aXJ)
_(oR,xOJ)
}
var tYJ=_n('view')
_rz(z,tYJ,'class',377,e,s,gg)
var eZJ=_n('view')
_rz(z,eZJ,'class',378,e,s,gg)
var b1J=_n('text')
var o2J=_oz(z,379,e,s,gg)
_(b1J,o2J)
_(eZJ,b1J)
_(tYJ,eZJ)
var x3J=_n('view')
_rz(z,x3J,'class',380,e,s,gg)
var o4J=_mz(z,'button',['bindtap',381,'class',1,'data-ubt-key',2,'openType',3],[],e,s,gg)
_(x3J,o4J)
var f5J=_mz(z,'button',['catchtap',385,'class',1,'data-ubt-key',2],[],e,s,gg)
_(x3J,f5J)
_(tYJ,x3J)
_(r,tYJ)
var fS=_v()
_(r,fS)
if(_oz(z,388,e,s,gg)){fS.wxVkey=1
var c6J=_mz(z,'view',['catchtap',389,'catchtouchmove',1,'class',2],[],e,s,gg)
var h7J=_mz(z,'canvas-image',['backgroundHeight',392,'backgroundUrl',1,'backgroundWidth',2,'bind:fail',3,'bind:savesuccess',4,'bind:success',5,'btnUrl',6,'pagePath',7,'qrcodeWidth',8,'qrcodeX',9,'qrcodeY',10],[],e,s,gg)
_(c6J,h7J)
_(fS,c6J)
}
var o8J=_n('view')
_rz(z,o8J,'class',403,e,s,gg)
var c9J=_n('view')
_rz(z,c9J,'class',404,e,s,gg)
var o0J=_mz(z,'text',['bindtap',405,'class',1],[],e,s,gg)
_(c9J,o0J)
var lAK=_n('text')
var aBK=_oz(z,407,e,s,gg)
_(lAK,aBK)
_(c9J,lAK)
_(o8J,c9J)
var tCK=_n('view')
_rz(z,tCK,'class',408,e,s,gg)
var eDK=_n('text')
_rz(z,eDK,'class',409,e,s,gg)
var bEK=_oz(z,410,e,s,gg)
_(eDK,bEK)
_(tCK,eDK)
var oFK=_n('text')
_rz(z,oFK,'class',411,e,s,gg)
var xGK=_oz(z,412,e,s,gg)
_(oFK,xGK)
_(tCK,oFK)
var oHK=_n('text')
_rz(z,oHK,'class',413,e,s,gg)
var fIK=_oz(z,414,e,s,gg)
_(oHK,fIK)
_(tCK,oHK)
var cJK=_n('text')
_rz(z,cJK,'class',415,e,s,gg)
var hKK=_oz(z,416,e,s,gg)
_(cJK,hKK)
_(tCK,cJK)
var oLK=_n('text')
_rz(z,oLK,'class',417,e,s,gg)
var cMK=_oz(z,418,e,s,gg)
_(oLK,cMK)
_(tCK,oLK)
var oNK=_n('text')
_rz(z,oNK,'class',419,e,s,gg)
var lOK=_oz(z,420,e,s,gg)
_(oNK,lOK)
_(tCK,oNK)
var aPK=_n('text')
_rz(z,aPK,'class',421,e,s,gg)
var tQK=_oz(z,422,e,s,gg)
_(aPK,tQK)
_(tCK,aPK)
_(o8J,tCK)
_(r,o8J)
var eRK=_mz(z,'view',['bindanimationend',423,'class',1],[],e,s,gg)
_(r,eRK)
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
fS.wxXCkey=3
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/2020cashback/canvas-image/canvas-image.wxml'] = [$gwx45_XC_0, './pages/train/2020cashback/canvas-image/canvas-image.wxml'];else __wxAppCode__['pages/train/2020cashback/canvas-image/canvas-image.wxml'] = $gwx45_XC_0( './pages/train/2020cashback/canvas-image/canvas-image.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/activation/index.wxml'] = [$gwx45_XC_0, './pages/train/activation/index.wxml'];else __wxAppCode__['pages/train/activation/index.wxml'] = $gwx45_XC_0( './pages/train/activation/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/2020cashback/canvas-image/canvas-image.wxss'] = setCssToHead([".",[1],"canvas-box{align-items:center;display:flex;height:calc(128vw * .85);justify-content:center}\n.",[1],"btn{height:",[0,102],";left:50%;margin-left:",[0,-273],";margin-top:",[0,80],";width:",[0,546],"}\n.",[1],"btn::after{border:0}\n",],undefined,{path:"./pages/train/2020cashback/canvas-image/canvas-image.wxss"});__wxAppCode__['pages/train/activation/index.wxss'] = setCssToHead([[2,"./pages/train/common/iconfont.wxss"],"body{background:#141d52}\n.",[1],"cont{flex:1}\nwx-button::after{border:0}\nwx-button{background-color:initial;margin:0;overflow:visible;padding:0}\n.",[1],"tgold{color:#dba46f}\n.",[1],"index-box{background:-webkit-linear-gradient(top,#1f2b64,#141d52 40%)}\n.",[1],"top-bar{color:#fff;height:",[0,88],";left:0;line-height:",[0,88],";position:fixed;right:0;top:0;z-index:100}\n.",[1],"top-bar.",[1],"fixed{background:#1f2b64}\n.",[1],"top-bar .",[1],"ifont-back{bottom:0;font-size:",[0,36],";height:",[0,88],";left:0;position:absolute;text-align:center;width:",[0,96],"}\n.",[1],"top-bar .",[1],"tit{font-size:",[0,34],";font-weight:600;padding:0 ",[0,200],";text-align:center}\n.",[1],"guest-top{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/guest-top.png) no-repeat 0 100%;background-size:100% ",[0,460],";position:relative}\n.",[1],"guest-top.",[1],"stu{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/stu-top.png) no-repeat 0 100%;background-size:100% ",[0,460],"}\n.",[1],"guest-top-bd{height:",[0,300],";padding-top:",[0,120],"}\n.",[1],"guest-top-bd .",[1],"slogan{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/slogan.png) no-repeat;background-size:cover;height:",[0,68],";margin:0 auto;width:",[0,510],"}\n.",[1],"guest-top-bd .",[1],"txt{color:#fff8ee;font-size:",[0,34],";font-weight:600;line-height:",[0,42],";margin-top:",[0,20],";text-align:center}\n.",[1],"owner-top{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/owner-top.png) no-repeat 0 100%;background-size:100% ",[0,350],";position:relative}\n.",[1],"owner-top-bd{align-items:flex-start;display:flex;height:",[0,200],";padding:",[0,100]," ",[0,52]," 0}\n.",[1],"owner-top-bd .",[1],"lbox{height:",[0,172],";margin-right:",[0,32],";overflow:hidden;position:relative;width:",[0,128],"}\n.",[1],"owner-top-bd .",[1],"icon-rock{animation:rock 1s linear infinite;background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/icon-rock.png) no-repeat;background-size:cover;height:",[0,192],";left:50%;margin-left:",[0,-42],";position:absolute;top:",[0,12],";width:",[0,84],";z-index:5}\n@-webkit-keyframes rock{0%,100%{top:",[0,12],"}\n66%{top:0}\n}.",[1],"owner-top-bd .",[1],"icon-light{animation:light 1.5s linear infinite;background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/top-light.png) no-repeat;background-size:cover;height:",[0,240],";left:50%;position:absolute;top:",[0,8],";transform:translateX(-50%);width:",[0,128],";z-index:4}\n@-webkit-keyframes light{0%{top:",[0,8],"}\n100%{top:",[0,-152],"}\n}.",[1],"owner-top-bd .",[1],"cont{padding-top:",[0,26],"}\n.",[1],"owner-top-bd .",[1],"tit{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/status-tit.png) no-repeat;background-size:",[0,412]," ",[0,108],";height:",[0,52],";width:",[0,412],"}\n.",[1],"owner-top-bd .",[1],"tit.",[1],"now{background-position:0 0}\n.",[1],"owner-top-bd .",[1],"tit.",[1],"suc{background-position:0 ",[0,-56],"}\n.",[1],"owner-top-bd .",[1],"txt{color:#fff8ef;font-size:",[0,28],";font-weight:600;margin-top:",[0,16],"}\n.",[1],"wrap{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/line-circle.png) no-repeat 0 ",[0,22],";background-size:",[0,120]," ",[0,1900],";padding-bottom:calc(",[0,9.662]," + env(safe-area-inset-bottom));position:relative;z-index:10}\n.",[1],"guest-top + .",[1],"wrap{margin-top:",[0,-10],"}\n.",[1],"owner-top + .",[1],"wrap{margin-top:",[0,-30],"}\n.",[1],"notice-box{align-items:center;background:#272f64;border-radius:0 ",[0,7.246]," ",[0,7.246]," ",[0,7.246],";box-shadow:inset 0 0 ",[0,9.662]," hsla(0,0%,100%,.16);display:flex;margin:0 ",[0,56]," ",[0,24],";padding:",[0,32]," ",[0,28],";position:relative;z-index:2}\n.",[1],"notice-box .",[1],"avatar{border-radius:",[0,32],";height:",[0,64],";margin-right:",[0,20],";width:",[0,64],"}\n.",[1],"notice-box .",[1],"cont{color:#9a9abb;font-size:",[0,26],";font-weight:600}\n.",[1],"notice-box .",[1],"strong{color:#fff}\n.",[1],"card-box{margin:0 ",[0,32]," ",[0,24],";position:relative;z-index:2}\n.",[1],"card-book,.",[1],"card-equity,.",[1],"card-suc,.",[1],"card-xinke{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/piao-1.png) no-repeat #fff;background-size:",[0,94]," ",[0,70],";border-radius:",[0,7.246]," ",[0,7.246]," 0 0;margin:0 ",[0,24],";position:relative}\n.",[1],"card-book::before,.",[1],"card-equity::before,.",[1],"card-suc::before,.",[1],"card-xinke::before{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/piao-2.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,122],";position:absolute;right:",[0,-56],";width:",[0,114],";z-index:2}\n.",[1],"card-xinke::before{bottom:",[0,66],"}\n.",[1],"card-equity::before{bottom:",[0,80],"}\n.",[1],"card-book::before{bottom:0}\n.",[1],"card-suc::before{bottom:",[0,128],"}\n.",[1],"card-book::after,.",[1],"card-equity::after,.",[1],"card-suc::after,.",[1],"card-xinke::after{background:-webkit-linear-gradient(top,#3e488a 10%,#515ca4);border-radius:",[0,14.493]," ",[0,14.493]," 0 0;bottom:0;content:\x22\x22;left:",[0,-24],";position:absolute;right:",[0,-24],";z-index:-1}\n.",[1],"card-xinke::after{top:",[0,170],"}\n.",[1],"card-equity::after{top:",[0,114],"}\n.",[1],"card-book::after{top:",[0,76],"}\n.",[1],"card-suc::after{top:",[0,128],"}\n.",[1],"card-btn{background:-webkit-linear-gradient(top,#323b73,#272f64);border-radius:0 0 ",[0,8.454]," ",[0,8.454],";box-shadow:0 ",[0,-3.019]," ",[0,12.077]," rgba(17,25,56,.3);padding:",[0,36],";position:relative}\n.",[1],"card-btn::before{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/piao-3.png) no-repeat;background-size:cover;bottom:",[0,52],";content:\x22\x22;height:",[0,92],";left:",[0,-32],";position:absolute;width:",[0,178],";z-index:-1}\n.",[1],"card-btn .",[1],"btn-share,.",[1],"card-btn .",[1],"btn-submit{background-color:initial;background-repeat:no-repeat;background-size:cover;border-radius:",[0,112],";font-size:",[0,40],";font-weight:600;height:",[0,112],";line-height:",[0,112],";margin:0 auto;width:",[0,614],"}\n.",[1],"card-btn .",[1],"btn-submit{background-image:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/btn-submit.png);color:#262737}\n.",[1],"card-btn .",[1],"btn-share{background-image:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/btn-share.png);color:#e2b58b;margin-top:",[0,24],"}\n.",[1],"card-btn .",[1],"breathe{animation:breathe 1s linear infinite}\n.",[1],"card-coupon-desc .",[1],"price{font-size:",[0,60],"}\n.",[1],"card-coupon-desc .",[1],"yuan{color:#262737;font-size:",[0,26],"}\n.",[1],"card-coupon-desc .",[1],"name{font-size:",[0,30],"}\n.",[1],"coupon-desc-text{background:linear-gradient(-90deg,#272f64,#323b73 52.94%,#272f64);color:#fff;font-size:",[0,24],";margin:",[0,24]," auto;padding:",[0,10],";text-align:center;width:100%}\n@-webkit-keyframes breathe{0%,100%{transform:scale(1)}\n50%{transform:scale(1.05)}\n}.",[1],"card-xinke-hd{align-items:center;background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/card-xinke-hd.png) no-repeat;background-size:100% ",[0,136],";border-radius:",[0,7.246]," ",[0,7.246]," 0 0;display:flex;height:",[0,132],";padding:0 ",[0,28],"}\n.",[1],"card-xinke-hd .",[1],"icon{border-radius:",[0,64],";box-shadow:0 ",[0,1.812]," ",[0,6.039]," hsla(29,69%,70%,.16);height:",[0,64],";margin-right:",[0,16],";width:",[0,64],"}\n.",[1],"card-xinke-hd .",[1],"tit{color:#303143;font-size:",[0,32],";font-weight:600}\n.",[1],"card-xinke-hd .",[1],"tag,.",[1],"card-xinke-hd .",[1],"tit{align-items:center;display:flex;flex-flow:row wrap}\n.",[1],"card-xinke-hd .",[1],"tag{background:-webkit-linear-gradient(left,#ebc9b0,#dc995a);border-radius:",[0,38],";color:#fff;font-size:",[0,20],";height:",[0,38],";margin-left:",[0,12],";padding:0 ",[0,16],"}\n.",[1],"card-xinke-hd .",[1],"ifont-lock,.",[1],"card-xinke-hd .",[1],"ifont-radio{font-size:",[0,20],";font-weight:400;margin:",[0,2]," ",[0,6]," 0 0}\n.",[1],"card-xinke-hd .",[1],"txt{color:#a88b79;font-size:",[0,22],";margin-top:",[0,4],"}\n.",[1],"card-xinke-add{display:flex;flex-flow:row wrap;justify-content:center;padding:",[0,48]," ",[0,70]," ",[0,74],"}\n.",[1],"card-xinke-add .",[1],"tit{color:#303143;font-size:",[0,36],";font-weight:600;line-height:",[0,44],";margin-bottom:",[0,36],";text-align:center;width:100%}\n.",[1],"card-xinke-add .",[1],"item{background:transparent;margin-right:",[0,40],";position:relative;text-align:center;width:",[0,95],"}\n.",[1],"card-xinke-add .",[1],"item:last-child{margin-right:0}\n.",[1],"card-xinke-add .",[1],"avatar{border:",[0,8]," solid #d8dbf7;border-radius:",[0,96],";display:block;height:",[0,96],";margin:0 auto;width:",[0,96],"}\n.",[1],"card-xinke-add .",[1],"add{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/icon-add.png) no-repeat;background-size:cover;height:",[0,112],";margin:0 auto;width:",[0,112],"}\n.",[1],"card-xinke-add .",[1],"txt{background:-webkit-linear-gradient(left,#8d96d5,#5d69bb);border-radius:",[0,38],";bottom:",[0,-18],";box-sizing:border-box;color:#fff;font-size:",[0,20],";left:60%;line-height:",[0,38],";max-width:",[0,132],";overflow:hidden;padding:0 ",[0,16],";position:absolute;text-overflow:ellipsis;transform:translateX(-50%);white-space:nowrap}\n.",[1],"card-xinke-frd{align-items:center;border-bottom:",[0,1]," solid #edeefd;display:flex;flex-flow:row wrap;margin:0 ",[0,28],";padding:",[0,28]," 0}\n.",[1],"card-xinke-frd .",[1],"item{margin-left:",[0,16],";position:relative}\n.",[1],"card-xinke-frd .",[1],"item:first-child{margin-left:0;padding-left:0}\n.",[1],"card-xinke-frd .",[1],"item::before{background:#edeefd;content:\x22\x22;height:",[0,64],";left:0;margin-top:",[0,-16],";position:absolute;top:50%;transform:scale(.5);transform-origin:left top;width:",[0,.604],"}\n.",[1],"card-xinke-frd .",[1],"item:first-child::before{display:none}\n.",[1],"card-xinke-frd .",[1],"avatar{border-radius:",[0,46],";display:block;height:",[0,46],";width:",[0,46],"}\n.",[1],"card-xinke-frd .",[1],"txt{color:#303143;font-size:",[0,26],";font-weight:600;margin-left:",[0,12],"}\n.",[1],"card-xinke-info{padding:",[0,48]," 0;text-align:center}\n.",[1],"card-xinke-info .",[1],"tit{color:#303143;font-size:",[0,36],";font-weight:600;line-height:",[0,44],";text-align:center}\n.",[1],"card-xinke-info .",[1],"txt{color:#a3a3b5;font-size:",[0,26],";margin-top:",[0,8],"}\n.",[1],"card-equity{padding:",[0,32],"}\n.",[1],"card-equity-hd{color:#303143;font-weight:600;margin-bottom:",[0,30],";text-align:center;width:100%}\n.",[1],"card-equity-hd .",[1],"tit{font-size:",[0,36],";line-height:",[0,44],"}\n.",[1],"card-equity-hd .",[1],"txt{font-size:",[0,30],";margin-bottom:",[0,12],"}\n.",[1],"card-equity-hd .",[1],"top{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/pop-equity-tit.png) no-repeat;background-size:cover;height:",[0,66],";left:50%;position:absolute;top:",[0,-20],";transform:translateX(-50%);width:",[0,404],"}\n.",[1],"card-equity-hd .",[1],"top + .",[1],"txt{margin-top:",[0,46],"}\n.",[1],"card-equity-bd{display:flex}\n.",[1],"card-equity-bd .",[1],"item{background:#f7f7fb;border-radius:",[0,3.623],";box-sizing:border-box;flex:1;height:",[0,248],";margin-right:",[0,18],";padding:",[0,60]," ",[0,20]," ",[0,20],";position:relative;text-align:center}\n.",[1],"card-equity-bd .",[1],"item:last-child{margin-right:0}\n.",[1],"card-equity-bd .",[1],"item::after{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/icon-and.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,62],";position:absolute;right:",[0,-40],";top:",[0,94],";width:",[0,62],";z-index:2}\n.",[1],"card-equity-bd .",[1],"item:last-child::after{display:none}\n.",[1],"card-equity-bd .",[1],"tag{background:-webkit-linear-gradient(left,#ebc9b0,#dc995a);border-radius:0 0 ",[0,1.812]," ",[0,1.812],";color:#fff;font-size:",[0,18],";left:50%;line-height:",[0,32],";padding:0 ",[0,10],";position:absolute;top:0;transform:translateX(-50%);white-space:nowrap}\n.",[1],"card-equity-bd .",[1],"icon{border-radius:",[0,70],";height:",[0,70],";width:",[0,70],"}\n.",[1],"card-equity-bd .",[1],"tit{font-size:",[0,30],";font-weight:600;margin-top:",[0,20],"}\n.",[1],"card-equity-bd .",[1],"txt{align-items:center;color:#a3a3b5;display:flex;flex-flow:row wrap;font-size:",[0,22],";margin-top:",[0,4],"}\n.",[1],"card-equity-bd .",[1],"ifont-detail{font-size:",[0,20],";margin:",[0,1.208]," 0 0 ",[0,6],"}\n.",[1],"card-book{padding:",[0,64],";text-align:center}\n.",[1],"card-book .",[1],"tit{color:#303143;font-size:",[0,36],";font-weight:600;line-height:",[0,44],";text-align:center}\n.",[1],"card-book .",[1],"txt{color:#a3a3b5;font-size:",[0,26],";margin-top:",[0,8],"}\n.",[1],"card-suc{padding:",[0,48]," ",[0,40],"}\n.",[1],"card-suc .",[1],"tit{color:#303143;font-size:",[0,36],";font-weight:600;line-height:",[0,44],";text-align:center}\n.",[1],"card-suc-coupon{align-items:center;background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/pop-suc-coupon.png) no-repeat;background-size:100% ",[0,140],";border-radius:",[0,4.831]," ",[0,8]," 0 0;display:flex;height:",[0,140],";margin-top:",[0,36],";padding:0 ",[0,28],"}\n.",[1],"card-suc-coupon .",[1],"icon{border-radius:",[0,64],";box-shadow:0 ",[0,1.812]," ",[0,6.039]," hsla(29,69%,70%,.16);height:",[0,64],";margin-right:",[0,16],";width:",[0,64],"}\n.",[1],"card-suc-coupon .",[1],"strong{color:#303143;font-size:",[0,32],";font-weight:600}\n.",[1],"card-suc-coupon .",[1],"txt{color:#a88b79;font-size:",[0,22],";margin-top:",[0,4],"}\n.",[1],"white-box{background:#272f64;border-radius:",[0,7.246],";margin:0 ",[0,32]," ",[0,24],";position:relative;z-index:2}\n.",[1],"jinli-box{padding:",[0,18]," ",[0,12]," ",[0,32],"}\n.",[1],"jinli-hd{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/jingli-top.png) no-repeat;background-size:100% ",[0,122],";height:",[0,122],"}\n.",[1],"jinli-bd{background:#fff;border-radius:",[0,3.623],";margin:0 ",[0,20],";padding-bottom:",[0,28],"}\n.",[1],"jinli-get{align-items:center;background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/jingli-bg.png) no-repeat;background-size:100% ",[0,114],";border-radius:",[0,3.623]," ",[0,3.623]," 0 0;display:flex;height:",[0,114],";padding:0 ",[0,24],"}\n.",[1],"jinli-get .",[1],"cont{color:#303143;font-size:",[0,32],";font-weight:600}\n.",[1],"jinli-get .",[1],"btn-get{background:-webkit-linear-gradient(left,#ffb695,#ff4f4a);border-radius:",[0,66],";color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,66],";line-height:",[0,66],";padding:0;width:",[0,168],"}\n.",[1],"jinli-get .",[1],"rbox{color:#a75c5c;font-size:",[0,26],";font-weight:600}\n.",[1],"jinli-info{display:flex;flex-flow:row wrap;justify-content:space-between;margin:",[0,32]," ",[0,24]," 0}\n.",[1],"jinli-info .",[1],"item{text-align:center;width:",[0,130],"}\n.",[1],"jinli-info .",[1],"icon{display:block;height:",[0,64],";margin:0 auto;width:",[0,64],"}\n.",[1],"jinli-info .",[1],"txt{color:#262737;font-size:",[0,24],";font-weight:600;margin-top:",[0,16],"}\n.",[1],"rule-box{padding:",[0,40]," ",[0,36]," ",[0,36],"}\n.",[1],"rule-box .",[1],"tit{color:#fff;font-size:",[0,36],";font-weight:600;margin-bottom:",[0,40],";text-align:center}\n.",[1],"rule-box .",[1],"tit::after,.",[1],"rule-box .",[1],"tit::before{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/rule-tit.png) no-repeat;background-size:",[0,122]," ",[0,14],";content:\x22\x22;display:inline-block;height:",[0,6],";margin:",[0,-1.208]," ",[0,24]," 0;vertical-align:middle;width:",[0,122],"}\n.",[1],"rule-box .",[1],"tit::before{background-position:0 0}\n.",[1],"rule-box .",[1],"tit::after{background-position:0 ",[0,-8],"}\n.",[1],"rule-box .",[1],"txt{color:#9a9abb;font-size:",[0,26],";margin-top:",[0,28],"}\n.",[1],"blackmask{background:rgba(0,0,0,.7);top:0;z-index:960}\n.",[1],"blackmask,.",[1],"pop-botm{bottom:0;left:0;position:fixed;right:0}\n.",[1],"pop-botm{background:#fff;border-radius:",[0,9.662]," ",[0,9.662]," 0 0;padding-bottom:env(safe-area-inset-bottom);z-index:1000}\n.",[1],"pop-mid{left:",[0,32],";position:fixed;right:",[0,32],";top:50%;transform:translateY(-50%);z-index:1000}\n.",[1],"pop-mid .",[1],"ifont-closed{bottom:",[0,-144],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-share{display:flex;flex-flow:row wrap;justify-content:space-between;padding:",[0,52]," ",[0,144]," ",[0,40],"}\n.",[1],"pop-share .",[1],"item{text-align:center}\n.",[1],"pop-share .",[1],"logo{display:block;height:",[0,112],";margin:0 auto;width:",[0,112],"}\n.",[1],"pop-share .",[1],"txt{color:#262737;font-size:",[0,28],";font-weight:600;margin-top:",[0,20],"}\n.",[1],"pop-jinli-cont{background:-webkit-linear-gradient(top,#272f64 15%,#4c5592);border-radius:",[0,7.246]," ",[0,7.246]," 0 0;padding-top:",[0,16],";position:relative}\n.",[1],"pop-jinli-cont::after{background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/piao-2.png) no-repeat;background-size:cover;bottom:",[0,44],";content:\x22\x22;height:",[0,122],";position:absolute;right:",[0,-32],";width:",[0,114],";z-index:2}\n.",[1],"pop-jinli .",[1],"jinli-hd{background-size:100% ",[0,120],";height:",[0,120],";margin:0 ",[0,16],"}\n.",[1],"pop-jinli .",[1],"jinli-bd{border-radius:",[0,3.623]," ",[0,3.623]," 0 0;margin:0 ",[0,32],";padding-bottom:",[0,36],"}\n.",[1],"pop-liuming .",[1],"card-book::before,.",[1],"pop-liuming .",[1],"card-btn::before{display:none}\n.",[1],"pop-liuming .",[1],"card-book{background-image:none}\n.",[1],"shadow{background:rgba(0,0,0,.7);height:100%;top:0;z-index:100}\n.",[1],"shadow,.",[1],"share-box{left:0;position:fixed;width:100%}\n.",[1],"share-box{background:#fff;border-radius:",[0,32]," ",[0,32]," 0 0;bottom:",[0,-332],";height:",[0,332],";z-index:960}\n.",[1],"share-box.",[1],"active{bottom:0;transition:all .3s ease-in-out}\n.",[1],"share-box .",[1],"title{font-size:",[0,40],";font-weight:700;line-height:",[0,58],";padding-top:",[0,40],";text-align:center}\n.",[1],"share-box .",[1],"title wx-text{position:relative}\n.",[1],"share-box .",[1],"title wx-text::after,.",[1],"share-box .",[1],"title wx-text::before{background:url(https://images3.c-ctrip.com/train/hd/20200305-ztrip-miandan/pop/Line.png) no-repeat;background-size:100% 100%;content:\x22\x22;height:",[0,4],";position:absolute;top:",[0,25],";width:",[0,24],"}\n.",[1],"share-box .",[1],"title wx-text::after{left:",[0,-38],"}\n.",[1],"share-box .",[1],"title wx-text::before{right:",[0,-38],"}\n.",[1],"share-box .",[1],"share-btn{display:flex;justify-content:center;padding-top:",[0,20],"}\n.",[1],"share-box .",[1],"pyqs,.",[1],"share-box .",[1],"wx{height:",[0,158],";margin:0 ",[0,30],";width:",[0,128],"}\n.",[1],"share-box .",[1],"wx{background:url(https://images3.c-ctrip.com/train/hd/20200305-ztrip-miandan/pop/wx.png) no-repeat;background-size:100% 100%}\n.",[1],"share-box .",[1],"pyqs{background:url(https://images3.c-ctrip.com/train/hd/20200305-ztrip-miandan/pop/pyq.png) no-repeat;background-size:100% 100%}\n.",[1],"share-box .",[1],"pyqs::after,.",[1],"share-box .",[1],"wx::after{border:none}\n.",[1],"share-image{align-items:center;display:flex;height:100vh;justify-content:center;left:0;position:fixed;top:0;width:100vw;z-index:1000}\n.",[1],"coupon-bd{background:url(https://images3.c-ctrip.com/train/2021/app/V8.44/xiaochengxu/quanyifenxiang/img-coupons.png);background-size:cover;border-radius:",[0,16],";box-sizing:border-box;display:flex;margin-top:",[0,32],";overflow:hidden;position:relative;text-align:center}\n.",[1],"coupon-left{box-sizing:border-box;padding:",[0,40]," ",[0,50],"}\n.",[1],"coupon-left-txt{color:#262737;font-family:PingFangSC-Regular;font-size:",[0,60],";margin-bottom:",[0,14],"}\n.",[1],"coupon-left-price{color:#262737;font-size:",[0,60],";font-weight:500;line-height:",[0,60],"}\n.",[1],"coupon-left-price wx-text{font-size:",[0,26],";line-height:",[0,32],"}\n.",[1],"coupon-right{box-sizing:border-box;flex:1;padding:",[0,32]," ",[0,24]," ",[0,18],";text-align:left}\n.",[1],"coupon-right .",[1],"txts-title{color:#333;font-size:",[0,30],";font-weight:500;line-height:",[0,38],";padding-bottom:",[0,10],";padding-left:",[0,10],";position:relative}\n.",[1],"coupon-right .",[1],"txts-title .",[1],"icon-doc{height:",[0,26],";width:",[0,26],"}\n.",[1],"coupon-right .",[1],"txts-date{color:#999;font-size:",[0,22],";line-height:",[0,32],";padding-bottom:",[0,26],";padding-left:",[0,10],"}\n.",[1],"coupon-box{background:#fff;border-radius:",[0,32]," ",[0,32]," 0 0;bottom:",[0,-482],";height:",[0,482],";left:0;position:fixed;width:100%;z-index:960}\n.",[1],"coupon-box.",[1],"active{bottom:0;transition:all .3s ease-in-out}\n.",[1],"coupon-box .",[1],"title{font-size:",[0,40],";font-weight:700;line-height:",[0,58],";padding-bottom:",[0,36],";padding-top:",[0,40],";text-align:center}\n.",[1],"coupon-box .",[1],"coupon-rule .",[1],"item{display:block;padding:",[0,12]," ",[0,32],"}\n.",[1],"coupon-box .",[1],"coupon-rule .",[1],"item:last-child{padding-bottom:46px}\n.",[1],"coupon-box .",[1],"ifont-closed-line{color:#b8b8b8;font-size:",[0,34],";left:5%;position:absolute}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box{align-items:center;background:url(https://images3.c-ctrip.com/train/2022/app/8.52/zhuliucheng/jihetu/img-quan.png)no-repeat;background-size:contain;display:flex;height:",[0,134],";margin-bottom:",[0,20],";width:",[0,574],"}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box:last-child{margin-bottom:0}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-left{align-items:center;display:flex;height:100%;justify-content:center;position:relative;width:",[0,154],"}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-left .",[1],"ticket-tip{background:linear-gradient(-90deg,#facca3,rgba(255,242,228,.24));border-radius:6px 0 6px 0;color:#b0622e;font-family:PingFangSC-Regular;font-size:",[0,20],";font-weight:400;left:0;padding:",[0,4]," ",[0,12],";position:absolute;top:0}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-left .",[1],"ticket-price{align-items:center;color:#262737;font-family:PingFangSC-Semibold;font-size:",[0,26],";height:",[0,48],";margin-top:",[0,16],"}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-left .",[1],"ticket-price wx-text{display:inline-block;height:",[0,48],";line-height:",[0,48],"}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-left .",[1],"ticket-price .",[1],"num{font-size:",[0,56],"}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-right{display:flex;flex-direction:column;height:100%;justify-content:center;padding-left:",[0,28],";width:",[0,420],"}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-right .",[1],"ticket-name{align-items:center;color:#262737;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;line-height:",[0,48],"}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-right .",[1],"ticket-name .",[1],"ifont-arr{font-size:",[0,19],";line-height:",[0,48],";padding-left:",[0,4],"}\n.",[1],"new-user-card-box .",[1],"ticket-container .",[1],"ticket-box .",[1],"ticket-box-right .",[1],"ticket-desc{color:#999;font-family:SFProText-Regular;font-size:",[0,24],";font-weight:400}\n.",[1],"qrcode-container{align-items:center;background:url(\x22https://images3.c-ctrip.com/train/2022/app/8.56/zengzhang/zhuli/kap.png\x22) no-repeat;background-size:contain;display:flex;flex-direction:column;height:",[0,750],";position:relative;width:100%}\n.",[1],"qrcode-container .",[1],"qrcode{border-radius:8px;height:",[0,343],";margin-top:",[0,50],";width:",[0,343],"}\n.",[1],"qrcode-container .",[1],"title{background:linear-gradient(-90deg,#edd3b5,#e3b07f);border-radius:21px;color:#fff9e8;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;margin-top:",[0,54],";padding:",[0,10]," ",[0,48],"}\n.",[1],"qrcode-container .",[1],"subtitle{color:#fff;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;margin-top:",[0,8],"}\n.",[1],"qrcode-container .",[1],"tips{color:#fff9e8;font-family:PingFangSC-Semibold;font-size:",[0,30],";font-weight:600;margin-top:",[0,48],"}\n.",[1],"qrcode-container .",[1],"hand-illustration{animation:handAni .96s ease-in-out infinite;bottom:",[0,150],";position:absolute;right:",[0,83],";width:",[0,188],"}\n@keyframes handAni{0%{transform:translate3d(0,0,0)}\n50%{transform:translate3d(-.3rem,-.3rem,0)}\n100%{transform:translate3d(0,0,0)}\n}.",[1],"card-box.",[1],"without-side-margin{margin-left:0;margin-right:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/activation/index.wxss:1:1)",{path:"./pages/train/activation/index.wxss"});
}$gwx45_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_1 || [];
function gz$gwx45_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_1=true;
var x=['./pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_1_1()
var oTK=e_[x[0]].i
_ai(oTK,x[1],e_,x[0],1,1)
var xUK=_v()
_(r,xUK)
var oVK=_oz(z,0,e,s,gg)
var fWK=_gd(x[0],oVK,e_,d_)
if(fWK){
var cXK={}
var cur_globalf=gg.f
xUK.wxXCkey=3
fWK(cXK,cXK,xUK,gg)
gg.f=cur_globalf
}
else _w(oVK,x[0],2,14)
oTK.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_1, './pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_1( './pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/addpasg/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_2 || [];
function gz$gwx45_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClose'])
Z([a,[3,'backmask '],[[2,'?:'],[[7],[3,'visible']],[1,'active'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'isFixed']],[1,''],[1,'backmask-absolute']]])
Z([a,[3,'new-guest-received-pop '],z[1][2]])
Z([3,'y-box'])
Z([3,'y-bg'])
Z([3,'slogan'])
Z([3,'https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/xinke.png'])
Z([3,'tit'])
Z([3,'送您 '])
Z([3,'p'])
Z([a,[[6],[[7],[3,'data']],[3,'priceAmount']],[3,'元']])
Z([3,' 特权礼包，请笑纳'])
Z([[2,'>'],[[6],[[6],[[6],[[7],[3,'data']],[3,'RightInfoType2']],[3,'list']],[3,'length']],[1,0]])
Z([3,'cash-box'])
Z([[2,'!'],[[7],[3,'unLoginShow']]])
Z([3,'tag'])
Z([3,'已领取'])
Z([3,'list'])
Z([[2,'||'],[[6],[[6],[[7],[3,'data']],[3,'RightInfoType2']],[3,'list']],[[4],[[5]]]])
Z([3,'item'])
Z([3,'icon'])
Z([[2,'||'],[[6],[[7],[3,'item']],[3,'IconUrl']],[1,'']])
Z([3,'text'])
Z([3,'title'])
Z([a,[[6],[[7],[3,'item']],[3,'Name']]])
Z([3,'desc'])
Z([a,[[6],[[7],[3,'item']],[3,'Desc']]])
Z([3,'add'])
Z([3,'https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/ic-add.png'])
Z([3,'box'])
Z(z[14])
Z(z[15])
Z(z[16])
Z(z[17])
Z([[2,'||'],[[6],[[6],[[7],[3,'data']],[3,'RightInfoType1']],[3,'list']],[[4],[[5]]]])
Z(z[19])
Z(z[20])
Z(z[21])
Z(z[23])
Z([a,z[24][1]])
Z(z[25])
Z([a,z[26][1]])
Z([3,'r-bg'])
Z(z[0])
Z([3,'ifont-close'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_2=true;
var x=['./pages/train/common/components/NewCustomerRight/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_2_1()
var oZK=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
_(r,oZK)
var c1K=_n('view')
_rz(z,c1K,'class',2,e,s,gg)
var o2K=_n('view')
_rz(z,o2K,'class',3,e,s,gg)
var l3K=_n('view')
_rz(z,l3K,'class',4,e,s,gg)
var t5K=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(l3K,t5K)
var e6K=_n('text')
_rz(z,e6K,'class',7,e,s,gg)
var b7K=_oz(z,8,e,s,gg)
_(e6K,b7K)
var o8K=_n('text')
_rz(z,o8K,'class',9,e,s,gg)
var x9K=_oz(z,10,e,s,gg)
_(o8K,x9K)
_(e6K,o8K)
var o0K=_oz(z,11,e,s,gg)
_(e6K,o0K)
_(l3K,e6K)
var a4K=_v()
_(l3K,a4K)
if(_oz(z,12,e,s,gg)){a4K.wxVkey=1
var fAL=_n('view')
_rz(z,fAL,'class',13,e,s,gg)
var cBL=_v()
_(fAL,cBL)
if(_oz(z,14,e,s,gg)){cBL.wxVkey=1
var hCL=_n('view')
_rz(z,hCL,'class',15,e,s,gg)
var oDL=_oz(z,16,e,s,gg)
_(hCL,oDL)
_(cBL,hCL)
}
var cEL=_n('view')
_rz(z,cEL,'class',17,e,s,gg)
var oFL=_v()
_(cEL,oFL)
var lGL=function(tIL,aHL,eJL,gg){
var oLL=_n('view')
_rz(z,oLL,'class',19,tIL,aHL,gg)
var xML=_mz(z,'image',['class',20,'src',1],[],tIL,aHL,gg)
_(oLL,xML)
var oNL=_n('view')
_rz(z,oNL,'class',22,tIL,aHL,gg)
var fOL=_n('view')
_rz(z,fOL,'class',23,tIL,aHL,gg)
var cPL=_oz(z,24,tIL,aHL,gg)
_(fOL,cPL)
_(oNL,fOL)
var hQL=_n('view')
_rz(z,hQL,'class',25,tIL,aHL,gg)
var oRL=_oz(z,26,tIL,aHL,gg)
_(hQL,oRL)
_(oNL,hQL)
_(oLL,oNL)
_(eJL,oLL)
return eJL
}
oFL.wxXCkey=2
_2z(z,18,lGL,e,s,gg,oFL,'item','index','')
_(fAL,cEL)
cBL.wxXCkey=1
_(a4K,fAL)
var cSL=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
_(a4K,cSL)
}
var oTL=_n('view')
_rz(z,oTL,'class',29,e,s,gg)
var lUL=_v()
_(oTL,lUL)
if(_oz(z,30,e,s,gg)){lUL.wxVkey=1
var aVL=_n('view')
_rz(z,aVL,'class',31,e,s,gg)
var tWL=_oz(z,32,e,s,gg)
_(aVL,tWL)
_(lUL,aVL)
}
var eXL=_n('view')
_rz(z,eXL,'class',33,e,s,gg)
var bYL=_v()
_(eXL,bYL)
var oZL=function(o2L,x1L,f3L,gg){
var h5L=_n('view')
_rz(z,h5L,'class',35,o2L,x1L,gg)
var o6L=_mz(z,'image',['class',36,'src',1],[],o2L,x1L,gg)
_(h5L,o6L)
var c7L=_n('view')
_rz(z,c7L,'class',38,o2L,x1L,gg)
var o8L=_oz(z,39,o2L,x1L,gg)
_(c7L,o8L)
_(h5L,c7L)
var l9L=_n('view')
_rz(z,l9L,'class',40,o2L,x1L,gg)
var a0L=_oz(z,41,o2L,x1L,gg)
_(l9L,a0L)
_(h5L,l9L)
_(f3L,h5L)
return f3L
}
bYL.wxXCkey=2
_2z(z,34,oZL,e,s,gg,bYL,'item','index','')
_(oTL,eXL)
lUL.wxXCkey=1
_(l3K,oTL)
a4K.wxXCkey=1
_(o2K,l3K)
_(c1K,o2K)
var tAM=_n('view')
_rz(z,tAM,'class',42,e,s,gg)
var eBM=_n('slot')
_(tAM,eBM)
_(c1K,tAM)
var bCM=_mz(z,'text',['bindtap',43,'class',1],[],e,s,gg)
_(c1K,bCM)
_(r,c1K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/common/components/NewCustomerRight/index.wxml'] = [$gwx45_XC_2, './pages/train/common/components/NewCustomerRight/index.wxml'];else __wxAppCode__['pages/train/common/components/NewCustomerRight/index.wxml'] = $gwx45_XC_2( './pages/train/common/components/NewCustomerRight/index.wxml' );
	__wxCodeSpace__.batchAddCompiledTemplate(function(G,R,D,Q,gdc,X,Y,Z,RG={}){var P=RG.P||function(a){return typeof a==='function'?a:()=>{}};return {'pages/train/common/components/NewCustomerRight/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"visible":new Array(2),"isFixed":new Array(1)},K=U===true,b=(C)=>{},f=(C)=>{},h=(C,T)=>{C||K||!!Z(U.data,"priceAmount")||undefined?T(Y(Y(X(D.data).priceAmount)+"元")):T()},g=(C,T,E)=>{C?T("送您 "):T();E("text",{},(N,C)=>{if(C)L(N,"p")},h);C?T(" 特权礼包，请笑纳"):T()},i,l,n=(C,T)=>{C?T("已领取"):T()},m=(C,T,E)=>{if(l===1){E("view",{},(N,C)=>{if(C)L(N,"tag")},n)}},p=(C,q,r,s,t,u,T,E)=>{var w=(C)=>{},y=(C,T)=>{C||K||Z(s,"Name")?T(Y(X(q).Name)):T()},z=(C,T)=>{C||K||Z(s,"Desc")?T(Y(X(q).Desc)):T()},x=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title")},y);E("view",{},(N,C)=>{if(C)L(N,"desc")},z)},v=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(s,"IconUrl")||undefined)O(N,"src",X(q).IconUrl||"")},w);E("view",{},(N,C)=>{if(C)L(N,"text")},x)};E("view",{},(N,C)=>{if(C)L(N,"item")},v)},o=(C,T,E,B,F)=>{F(X(X(D.data).RightInfoType2).list||[],null,U?!!(Z(Z(U.data,"RightInfoType2"),"list")||Q.a([]))||undefined:undefined,null,p)},k=(C,T,E,B)=>{l=!D.unLoginShow?1:0;B(l,m);E("view",{},(N,C)=>{if(C)L(N,"list")},o)},q=(C)=>{},j=(C,T,E)=>{if(i===1){E("view",{},(N,C)=>{if(C)L(N,"cash-box")},k);E("image",{},(N,C)=>{if(C)L(N,"add");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/ic-add.png")},q)}},s,u=(C,T)=>{C?T("已领取"):T()},t=(C,T,E)=>{if(s===1){E("view",{},(N,C)=>{if(C)L(N,"tag")},u)}},w=(C,x,y,z,A0,B0,T,E)=>{var D0=(C)=>{},E0=(C,T)=>{C||K||Z(z,"Name")?T(Y(X(x).Name)):T()},F0=(C,T)=>{C||K||Z(z,"Desc")?T(Y(X(x).Desc)):T()},C0=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(z,"IconUrl")||undefined)O(N,"src",X(x).IconUrl||"")},D0);E("view",{},(N,C)=>{if(C)L(N,"title")},E0);E("view",{},(N,C)=>{if(C)L(N,"desc")},F0)};E("view",{},(N,C)=>{if(C)L(N,"item")},C0)},v=(C,T,E,B,F)=>{F(X(X(D.data).RightInfoType1).list||[],null,U?!!(Z(Z(U.data,"RightInfoType1"),"list")||Q.a([]))||undefined:undefined,null,w)},r=(C,T,E,B)=>{s=!D.unLoginShow?1:0;B(s,t);E("view",{},(N,C)=>{if(C)L(N,"list")},v)},e=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"slogan");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/xinke.png")},f);E("text",{},(N,C)=>{if(C)L(N,"tit")},g);i=X(X(X(D.data).RightInfoType2).list).length>0?1:0;B(i,j);E("view",{},(N,C)=>{if(C)L(N,"box")},r)},d=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"y-bg")},e)},x=(C,T,E,B,F,S)=>{S("")},y=(C)=>{},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"y-box")},d);E("view",{},(N,C)=>{if(C)L(N,"r-bg")},x);E("text",{},(N,C)=>{if(C)L(N,"ifont-close");if(C)O(N,"bindtap","onClose")},y)},a=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.visible;var $B=D.isFixed;if(C||K||!!(U.visible||($A?undefined:undefined)||U.isFixed||($B?undefined:undefined))||undefined)L(N,"backmask "+Y($A?"active":"")+" "+Y($B?"":"backmask-absolute"));A["visible"][0]=A["isFixed"][0]=(D,E,T)=>{var $C=D.visible;var $D=D.isFixed;L(N,"backmask "+Y($C?"active":"")+" "+Y($D?"":"backmask-absolute"))};if(C)O(N,"bindtap","onClose")},b);E("view",{},(N,C)=>{var $A=D.visible;if(C||K||!!(U.visible||($A?undefined:undefined))||undefined)L(N,"new-guest-received-pop "+Y($A?"active":""));A["visible"][1]=(D,E,T)=>{var $B=D.visible;L(N,"new-guest-received-pop "+Y($B?"active":""))}},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/common/components/SwiperBanner/banner':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,f=(C,g,h,i,j,k,T,E)=>{var m=(C)=>{},l=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");if(C||K||Z(i,"imgURL"))O(N,"src",X(g).imgURL);if(C)O(N,"bindtap","swiperclick");if(C||K||i)R.d(N,"item",g)},m)};E("swiper-item",{},(N,C)=>{},l)},e=(C,T,E,B,F)=>{F(D._bannerItemList,"index",U?U._bannerItemList:undefined,[0,"_bannerItemList"],f)},d=(C,T,E)=>{E("swiper",{},(N,C)=>{if(C)L(N,"swiper");if(C||K||!!U.Height||undefined)R.y(N,"height:"+Y(D.Height)+"rpx;");if(C)O(N,"autoplay",true);if(C)O(N,"circular",true);if(C||K||U.interval)O(N,"interval",D.interval);if(C||K||U.duration)O(N,"duration",D.duration);if(C)O(N,"bindchange","swiperChange")},e)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"banner-outter");if(C||K||!!(U.Width||U.Height||U.Radius)||undefined)R.y(N,"width:"+Y(D.Width)+"rpx;height:"+Y(D.Height)+"rpx;border-radius:"+Y(D.Radius)+"px")},d)}},a=(C,T,E,B)=>{b=D._bannerItemList&&X(D._bannerItemList).length?1:0;B(b,c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/SubscribeGuide/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"visible":new Array(2),"showVideo":new Array(1)},K=U===true,b=(C)=>{},c=(C)=>{},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"save-task-pop-shadow");if(C||K||U.visible)O(N,"wx-if",D.visible);A["visible"][0]=(D,E,T)=>{O(N,"wx-if",D.visible);E(N)}},b);E("view",{},(N,C)=>{if(C)L(N,"save-task-pop");if(C||K||!!(U.visible||U.showVideo)||undefined)O(N,"wx-if",D.visible&&D.showVideo);A["visible"][1]=A["showVideo"][0]=(D,E,T)=>{O(N,"wx-if",D.visible&&D.showVideo);E(N)}},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/loreal_bar/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"statusBarHeight":new Array(1),"leftWidth":new Array(1),"extClass":new Array(1),"background":new Array(1),"displayStyle":new Array(1),"innerPaddingRight":new Array(1),"navBarHeight":new Array(1),"color":new Array(1)},K=U===true,e,i=(C)=>{},h=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__button weui-navigation-bar__btn_goback")},i)},g=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__btn_goback_wrapper");if(C)O(N,"bindtap","back");if(C)O(N,"hover-class","weui-active");if(C)O(N,"aria-role","button");if(C)O(N,"aria-label","返回")},h)},f=(C,T,E,B,F,S)=>{if(e===1){E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__buttons")},g)}else{S("left")}},d=(C,T,E,B)=>{e=D.back?1:0;B(e,f)},k,n=(C)=>{},m=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-loading");if(C||K||!!(Z(U.size,"width")||Z(U.size,"height"))||undefined)R.y(N,"width:"+Y(X(D.size).width)+"rpx;height:"+Y(X(D.size).height)+"rpx;");if(C)O(N,"aria-role","img");if(C)O(N,"aria-label","加载中")},n)},l=(C,T,E)=>{if(k===1){E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__loading");if(C)O(N,"aria-role","alert")},m)}},o,q=(C,T)=>{C||K||U.title?T(Y(D.title)):T()},p=(C,T,E,B,F,S)=>{if(o===1){E("text",{},(N,C)=>{},q)}else{S("center")}},j=(C,T,E,B)=>{k=D.loading?1:0;B(k,l);o=D.title?1:0;B(o,p)},r=(C,T,E,B,F,S)=>{S("right")},c=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__left");if(C||K||U.leftWidth)R.y(N,D.leftWidth);A["leftWidth"][0]=(D,E,T)=>{R.y(N,D.leftWidth)}},d);E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__center")},j);E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__right")},r)},b=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"weui-navigation-bar__inner");if(C||K||!!(U.statusBarHeight||U.navBarHeight||U.color||U.background||U.displayStyle||U.innerPaddingRight)||undefined)R.y(N,"padding-top: "+Y(D.statusBarHeight)+"px; height: "+Y(D.navBarHeight)+"px; color: "+Y(D.color)+"; background: "+Y(D.background)+"; "+Y(D.displayStyle)+"; "+Y(D.innerPaddingRight)+";");A["statusBarHeight"][0]=A["navBarHeight"][0]=A["color"][0]=A["background"][0]=A["displayStyle"][0]=A["innerPaddingRight"][0]=(D,E,T)=>{R.y(N,"padding-top: "+Y(D.statusBarHeight)+"px; height: "+Y(D.navBarHeight)+"px; color: "+Y(D.color)+"; background: "+Y(D.background)+"; "+Y(D.displayStyle)+"; "+Y(D.innerPaddingRight)+";")}},c)},a=(C,T,E)=>{E("view",{},(N,C)=>{if(C||K||!!U.extClass||undefined)L(N,"weui-navigation-bar "+Y(D.extClass));A["extClass"][0]=(D,E,T)=>{L(N,"weui-navigation-bar "+Y(D.extClass))}},b)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/robTaskModal/index':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={},K=U===true,b,e,g=(C)=>{},f=(C,T,E)=>{if(e===1){E("view",{},(N,C)=>{var $A=!D.show;if(C||K||!!(U.show||($A?undefined:undefined))||undefined)L(N,"mkt-mask "+Y($A?"mkt-mask_hidden":""));if(C)O(N,"bindtap","close");if(C)O(N,"catchtouchmove","stopEvent")},g)}},h,k=(C,T,E,B,F,S)=>{S("")},j=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"mkt-dialog");if(C)O(N,"catchtap","stopEvent")},k)},i=(C,T,E)=>{if(h===1){E("view",{},(N,C)=>{if(C||K||!!U.extClass||undefined)L(N,"mkt-dialog__wrp "+Y(D.extClass));if(C)O(N,"bindtap","close")},j)}},d=(C,T,E,B)=>{e=D.mask&&D.show?1:0;B(e,f);h=D.show?1:0;B(h,i)},c=(C,T,E)=>{if(b===1){E("view",{},(N,C)=>{if(C)L(N,"mkt-skyline-wrap")},d)}},l,o,q=(C)=>{},p=(C,T,E)=>{if(o===1){E("view",{},(N,C)=>{var $A=!D.show;if(C||K||!!(U.show||($A?undefined:undefined))||undefined)L(N,"mkt-mask "+Y($A?"mkt-mask_hidden":""));if(C)O(N,"bindtap","close");if(C)O(N,"catchtouchmove","stopEvent")},q)}},r,u=(C,T,E,B,F,S)=>{S("")},t=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"mkt-dialog-2");if(C)O(N,"catchtap","stopEvent")},u)},s=(C,T,E)=>{if(r===1){E("view",{},(N,C)=>{if(C||K||!!U.extClass||undefined)L(N,"mkt-dialog__wrp "+Y(D.extClass));if(C)O(N,"bindtap","close")},t)}},n=(C,T,E,B)=>{o=D.mask&&D.show?1:0;B(o,p);r=D.show?1:0;B(r,s)},m=(C,T,E)=>{if(l===1){E("view",{},(N,C)=>{if(C)L(N,"mkt-skyline-wrap")},n)}},a=(C,T,E,B)=>{b=D.popupType==1?1:0;B(b,c);l=D.popupType==2?1:0;B(l,m)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),'pages/train/robshare/skyline':(()=>{var H={};var S;var I=(P)=>{if(!S)S=Object.assign({},(G["pages/train/common/components/favoriteModal/favoriteModal"]||{})._,(G["pages/train/common/components/StudentCard/studentcard"]||{})._,(G["pages/train/common/components/robCouponPop/robCouponPop"]||{})._,(G["pages/train/common/components/NewCustomerRight/newGuest.templates"]||{})._,(G["pages/train/common/components/NewCustomerRight/index"]||{})._,(G["pages/train/robshare/lostUserPop/lostUserPop"]||{})._,H);return S[P]};H[""]=(R,C,D,U)=>{var L=R.c,M=R.m,O=R.r,A={"skylineBarBackground":new Array(1),"newGuestReceivedPopData":new Array(1),"subVideoSource":new Array(1),"subscribeGuideFlag":new Array(1),"ruleDesc":new Array(1),"showTaskRulePanel":new Array(1)},K=U===true,b=(C)=>{},d,g=(C)=>{},h,j=(C)=>{},k=(C)=>{},i=(C,T,E)=>{if(h===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popHdSrc")||undefined)O(N,"src",X(D.themeConfig).popHdSrc||"")},j)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png")},k)}},l,p=(C,T)=>{var $A=D.isSuperVip||D.OrderUserIsSuperMember;var $B=D.curPkgIdx;var $C=D.curPkgIdx;C||K||!!(U.isSuperVip||U.OrderUserIsSuperMember||($A?!!(U.curPkgIdx||Z(U.accePackages,$B))||undefined:!!(U.curPkgIdx||Z(U.accePackages,$C))||undefined))||undefined?T(Y("\n                 "+Y($A?X(D.accePackages)[$B]*4:X(D.accePackages)[$C]*2)+"\n             ")):T()},o=(C,T,E)=>{C?T("\n             翻倍成功，帮好友获得\n             "):T();E("text",{},(N,C)=>{if(C)L(N,"tgold")},p);C?T("\n             个助力包\n         "):T()},s,u=(C)=>{},v=(C)=>{},t=(C,T,E)=>{if(s===1){E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C||K||!!Z(U.themeConfig,"marqueeSrc")||undefined)O(N,"src",X(D.themeConfig).marqueeSrc||"")},u)}else{E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang.png")},v)}},x,z=(C)=>{},A0=(C)=>{},y=(C,T,E)=>{if(x===1){E("image",{},(N,C)=>{if(C)L(N,"img-vip");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-fanbei-card.png")},z)}else{E("image",{},(N,C)=>{if(C)L(N,"img-vip");if(C)O(N,"src","https://images3.c-ctrip.com/train/2021/xiaochengxu/8.35/pop-jiasu-fanbei-card-2@3x.png")},A0)}},w=(C,T,E,B)=>{x=D.isSuperVip||D.OrderUserIsSuperMember?1:0;B(x,y)},r=(C,T,E,B)=>{s=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(s,t);E("view",{},(N,C)=>{if(C)L(N,"jiasu-fanbei-suc")},w)},q=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetable-block-vip")},r)},n=(C,T,E,B,F,S,J)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetxt")},o);J(q)},C0,E0=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y("\n             - 正在帮TA抽取"+Y($A?"火箭":"助力包")+" -\n         ")):T()},D0=(C,T,E)=>{if(C0===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetxt")},E0)}},F0,I0,L0=(C,T)=>{var $A=D.curPkgIdx;C||K||!!U.curPkgIdx||Z(U.accePackages,$A)?T(Y(X(D.accePackages)[$A])):T()},K0=(C,T,E)=>{C?T("\n                 恭喜！帮好友获得"):T();E("span",{},(N,C)=>{if(C)L(N,"tgold")},L0);var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y("个"+Y($A?"火箭":"助力包")+"\n             ")):T()},M0=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y("很遗憾，您没有抽中"+Y($A?"火箭":"助力包"))):T()},J0=(C,T,E)=>{if(I0===1){E("text",{},(N,C)=>{if(C)R.y(N,"color:#fff;margin-top:-28rpx;")},K0)}else{E("text",{},(N,C)=>{if(C)R.y(N,"color:#fff;margin-top:-28rpx;")},M0)}},H0=(C,T,E,B)=>{var $A=D.curPkgIdx;I0=X(D.accePackages)[$A]!=="0"?1:0;B(I0,J0)},G0=(C,T,E)=>{if(F0===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetxt")},H0)}},N0,Q0,S0=(C)=>{},T0=(C)=>{},R0=(C,T,E)=>{if(Q0===1){E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C||K||!!Z(U.themeConfig,"marqueeSrc")||undefined)O(N,"src",X(D.themeConfig).marqueeSrc||"")},S0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang.png")},T0)}},V0=(C,W0,X0,Y0,Z0,a0,T,E)=>{var d0,f0=(C)=>{},g0=(C)=>{},e0=(C,T,E)=>{if(d0===1){E("image",{},(N,C)=>{if(C)L(N,"img-item");if(C||K||!!Z(U.themeConfig,"itemSrc")||undefined)O(N,"src",X(D.themeConfig).itemSrc||"")},f0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-item");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-default.png")},g0)}},i0=(C,T)=>{C||K||!!Y0||undefined?T(Y(Y(W0)+"个")):T()},h0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"strong")},i0)},j0=(C,T)=>{C?T("助力包"):T()},c0=(C,T,E,B)=>{d0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(d0,e0);E("view",{},(N,C)=>{if(C)L(N,"tit")},h0);E("view",{},(N,C)=>{if(C)L(N,"txt")},j0)},m0=(C,T)=>{C||K||!!Y0||undefined?T(Y(Y(W0)+"个")):T()},l0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"strong")},m0)},n0=(C,T)=>{C?T("助力包"):T()},k0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},l0);E("view",{},(N,C)=>{if(C)L(N,"txt")},n0)},b0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"overturn-item")},c0);E("view",{},(N,C)=>{if(C)L(N,"overturn-item")},k0)};E("view",{},(N,C)=>{var $A=X0===D.curPkgIdx;var $B=X(D.lottery).isRunning;var $C=!X(D.lottery).isRunning&&X0===D.curPkgIdx;if(C||K||!!(Z0||U.curPkgIdx||($A?undefined:undefined)||Z(U.lottery,"isRunning")||($B?undefined:undefined)||Z(U.lottery,"isRunning")||Z0||U.curPkgIdx||($C?undefined:undefined))||undefined)L(N,"item overturn "+Y($A?"cur":"")+" "+Y($B?"":"end")+" "+Y($C?"active":""));var $D=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($D?Z(U.themeConfig,"fontColor"):undefined))||undefined)R.y(N,"color:"+Y($D?X(D.themeConfig).fontColor:"#fff"))},b0)},U0=(C,T,E,B,F)=>{F(D.accePackages||[],"index",U?!!(U.accePackages||Q.a([]))||undefined:undefined,null,V0)},P0=(C,T,E,B)=>{Q0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(Q0,R0);E("view",{},(N,C)=>{},U0)},X0,Z0=(C)=>{},a0=(C)=>{},Y0=(C,T,E)=>{if(X0===1){E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C||K||!!Z(U.themeConfig,"marqueeSrc")||undefined)O(N,"src",X(D.themeConfig).marqueeSrc||"")},Z0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-choujiang");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang.png")},a0)}},c0=(C,d0,e0,f0,g0,h0,T,E,B)=>{var i0,l0,n0=(C)=>{},o0=(C)=>{},m0=(C,T,E)=>{if(l0===1){E("image",{},(N,C)=>{if(C)L(N,"img-item");if(C||K||!!Z(U.themeConfig,"itemSrc")||undefined)O(N,"src",X(D.themeConfig).itemSrc||"")},n0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-item");if(C)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-default.png")},o0)}},q0=(C,T)=>{C||K||!!f0||undefined?T(Y(Y(d0)+"个")):T()},p0=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"strong")},q0)},r0=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!U.newFeatureFlag||($A?undefined:undefined)?T(Y($A?"火箭":"助力包")):T()},k0=(C,T,E,B)=>{l0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(l0,m0);E("view",{},(N,C)=>{if(C)L(N,"tit")},p0);E("view",{},(N,C)=>{if(C)L(N,"txt")},r0)},j0=(C,T,E)=>{if(i0===1){E("view",{},(N,C)=>{var $A=e0==D.curPkgIdx;var $B=X(D.lottery).isRunning;if(C||K||!!(g0||U.curPkgIdx||($A?undefined:undefined)||Z(U.lottery,"isRunning")||($B?undefined:undefined))||undefined)L(N,"item "+Y($A?"cur":"")+" "+Y($B?"":"end"));var $C=X(D.themeConfig).open&&D.isInActivityTime;var $D=X(D.themeConfig).open&&X(D.themeConfig).curSrc&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($C?Z(U.themeConfig,"fontColor"):undefined)||Z(U.themeConfig,"open")||Z(U.themeConfig,"curSrc")||U.isInActivityTime||($D?Z(U.themeConfig,"curSrc"):undefined))||undefined)R.y(N,"color:"+Y($C?X(D.themeConfig).fontColor:"#fff")+";background-image:url("+Y($D?X(D.themeConfig).curSrc:"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-cur.png")+");")},k0)}};i0=!D.isSuperVip&&!D.OrderUserIsSuperMember?1:0;B(i0,j0)},b0=(C,T,E,B,F)=>{F(D.accePackages||[],"index",U?!!(U.accePackages||Q.a([]))||undefined:undefined,null,c0)},W0=(C,T,E,B)=>{X0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(X0,Y0);E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetable-item-flex")},b0)},O0=(C,T,E)=>{if(N0===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetable-block-vip")},P0)}else{E("view",{},(N,C)=>{if(C)L(N,"jiasu-tunetable-block")},W0)}},B0=(C,T,E,B)=>{C0=X(D.lottery).isRunning?1:0;B(C0,D0);F0=!X(D.lottery).isRunning&&(!X(D.lottery).hasResult||!(D.isSuperVip||D.OrderUserIsSuperMember))?1:0;B(F0,G0);N0=D.isSuperVip||D.OrderUserIsSuperMember?1:0;B(N0,O0)},m=(C,T,E)=>{if(l===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-pop-bd")},n)}else{E("view",{},(N,C)=>{if(C)L(N,"jiasu-pop-bd")},B0)}},f=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"beam")},g);h=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(h,i);var $A=D.curPkgIdx;l=(D.isSuperVip||D.OrderUserIsSuperMember)&&X(D.lottery).hasResult&&X(D.accePackages)[$A]!=="0"?1:0;B(l,m)},e=(C,T,E)=>{if(d===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-pop-box")},f)}},d0,g0=(C)=>{},f0=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"jiasu-mask");if(C)O(N,"formType","submit");if(C)O(N,"bindtap","empty");if(C)R.i(N,"c_train_wx_robsharenew_hidebackdrop")},g0)},e0=(C,T,E)=>{if(d0===1){E("form",{},(N,C)=>{if(C)L(N,"jiasu-mask-wrap");if(C)O(N,"bindsubmit","hideBackdropSubmit");if(C)O(N,"report-submit","true")},f0)}},h0,m0,o0=(C)=>{},p0=(C)=>{},n0=(C,T,E)=>{if(m0===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popHdSrc")||undefined)O(N,"src",X(D.themeConfig).popHdSrc||"")},o0)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||undefined)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png?v=23011220")},p0)}},r0,u0=(C)=>{},v0,z0,B1=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A)||U.GrabAccelNumber)||undefined?T(Y(Y(X(D.accePackages)[$A]*2||D.GrabAccelNumber)+"个")):T()},C1=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A)||U.GrabAccelNumber)||undefined?T(Y(Y(X(D.accePackages)[$A]||D.GrabAccelNumber)+"个")):T()},A1=(C,T,E)=>{if(z0===1){E("span",{},(N,C)=>{if(C)L(N,"tblue")},B1)}else{E("span",{},(N,C)=>{if(C)L(N,"tblue")},C1)}},y0=(C,T,E,B)=>{C?T("您的好友已获得"):T();z0=D.isSuperVip||D.OrderUserIsSuperMember?1:0;B(z0,A1);var $A=D.newFeatureFlag;C||K||!!U.newFeatureFlag||($A?undefined:undefined)?T(Y($A?"火箭":"助力包")):T()},x0=(C,T,E)=>{E("text",{},(N,C)=>{},y0)},D1=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y("很遗憾，没有抽中"+Y($A?"火箭":"助力包"))):T()},w0=(C,T,E)=>{if(v0===1){E("view",{},(N,C)=>{if(C)L(N,"tit")},x0)}else{E("view",{},(N,C)=>{if(C)L(N,"tit")},D1)}},F1,H1=(C,T)=>{C?T("确定"):T()},I1=(C,T)=>{C?T("确定"):T()},G1=(C,T,E)=>{if(F1===1){E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C||K||!!(Z(U.themeConfig,"btnSrc")||Z(U.themeConfig,"couponColor"))||undefined)R.y(N,"background-image:url("+Y(X(D.themeConfig).btnSrc)+");color:"+Y(X(D.themeConfig).couponColor));if(C)O(N,"catchtap","hideSuccessPkg");if(C)R.d(N,"type","end")},H1)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png);color:#fff");if(C)O(N,"catchtap","hideSuccessPkg");if(C)R.d(N,"type","end")},I1)}},E1=(C,T,E,B)=>{F1=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(F1,G1)},J1,M1=(C,T)=>{C?T("感谢助力送你1个携程积分盒 >"):T()},L1=(C,T,E)=>{E("text",{},(N,C)=>{},M1)},K1=(C,T,E)=>{if(J1===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-result-jifen");if(C)R.y(N,"position:relative");if(C)O(N,"bindtap","goJifenIndexPage");if(C)R.d(N,"type","2")},L1)}},N1,Q1=(C,T)=>{C||K||!!U.CouponDesc||undefined?T(Y("感谢助力送你一张"+Y(D.CouponDesc))):T()},P1=(C,T,E)=>{E("text",{},(N,C)=>{},Q1)},O1=(C,T,E)=>{if(N1===1){E("view",{},(N,C)=>{if(C)L(N,"gc")},P1)}},t0=(C,T,E,B)=>{E("view",{},(N,C)=>{var $B=D.curPkgIdx;var $A=X(D.accePackages)[$B]!=="0";if(C||K||!!(U.curPkgIdx||Z(U.accePackages,$B)||($A?undefined:undefined))||undefined)L(N,"slogan "+Y($A?"suc":"fail"));var $C=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($C?!!Z(U.themeConfig,"sloganImg")||undefined:undefined))R.y(N,$C?"background-image: url("+X(D.themeConfig).sloganImg+");":"")},u0);var $A=D.curPkgIdx;v0=X(D.accePackages)[$A]!=="0"?1:0;B(v0,w0);E("view",{},(N,C)=>{if(C)R.y(N,"height:130rpx;")},E1);J1=!D.hideJifenFlag?1:0;B(J1,K1);N1=D.CouponDesc&&D.hideJifenFlag?1:0;B(N1,O1)},s0=(C,T,E)=>{if(r0===1){E("view",{},(N,C)=>{if(C)L(N,"cont status")},t0)}},q0=(C,T,E,B)=>{r0=D.showMask==="success-pkg"?1:0;B(r0,s0)},l0=(C,T,E,B)=>{m0=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(m0,n0);E("view",{},(N,C)=>{if(C)L(N,"jiasu-result-bd")},q0)},k0=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.CouponDesc;var $B=D.isNationalActivityOpen;if(C||K||!!(U.CouponDesc||($A?undefined:undefined)||U.isNationalActivityOpen||($B?undefined:undefined))||undefined)L(N,"pop-jiasu-result "+Y($A?"pop-end":"")+" "+Y($B?"chunyun":""))},l0)},j0=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box")},k0)},i0=(C,T,E)=>{if(h0===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid");if(C)O(N,"bindtap","hideBackdrop")},j0)}},R1,U1=(C)=>{},W1=(C)=>{},X1=(C,T)=>{C||K||!!U.GrabAccelNumber||undefined?T(Y("您的好友已获得"+Y(D.GrabAccelNumber)+"个助力包")):T()},V1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-zlcg.png")},W1);E("text",{},(N,C)=>{},X1)},Z1=(C)=>{},b1=(C)=>{},a1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-bts.png")},b1)},c1=(C,T)=>{C?T("0元火车游全新体验 下一站「 远方 」"):T()},Y1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"logo")},Z1);E("view",{},(N,C)=>{if(C)L(N,"tit")},a1);E("view",{},(N,C)=>{if(C)L(N,"txt")},c1)},f1=(C,g1,h1,i1,j1,k1,T,E)=>{var o1=(C)=>{},q1=(C)=>{},r1=(C,T)=>{var $A=g1;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"CityName")?T(Y(X(X(D.blindBoxCityList)[$A]).CityName)):T()},s1=(C,T)=>{var $A=g1;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"Desc")?T(Y(X(X(D.blindBoxCityList)[$A]).Desc)):T()},p1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"BgColor"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).BgColor||"")},q1);E("view",{},(N,C)=>{if(C)L(N,"tit")},r1);E("view",{},(N,C)=>{if(C)L(N,"txt")},s1)},n1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"Image"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).Image||"")},o1);E("view",{},(N,C)=>{if(C)L(N,"tag")},p1)},u1=(C)=>{},w1=(C)=>{},x1=(C,T)=>{var $A=g1+1;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"CityName")?T(Y(X(X(D.blindBoxCityList)[$A]).CityName)):T()},y1=(C,T)=>{var $A=g1+1;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"Desc")?T(Y(X(X(D.blindBoxCityList)[$A]).Desc)):T()},v1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1+1;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"BgColor"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).BgColor||"")},w1);E("view",{},(N,C)=>{if(C)L(N,"tit")},x1);E("view",{},(N,C)=>{if(C)L(N,"txt")},y1)},t1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1+1;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"Image"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).Image||"")},u1);E("view",{},(N,C)=>{if(C)L(N,"tag")},v1)},A2=(C)=>{},C2=(C)=>{},D2=(C,T)=>{var $A=g1+2;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"CityName")?T(Y(X(X(D.blindBoxCityList)[$A]).CityName)):T()},E2=(C,T)=>{var $A=g1+2;C||K||!!i1||Z(Z(U.blindBoxCityList,$A),"Desc")?T(Y(X(X(D.blindBoxCityList)[$A]).Desc)):T()},B2=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1+2;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"BgColor"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).BgColor||"")},C2);E("view",{},(N,C)=>{if(C)L(N,"tit")},D2);E("view",{},(N,C)=>{if(C)L(N,"txt")},E2)},z1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");var $A=g1+2;if(C||K||!!(i1||Z(Z(U.blindBoxCityList,$A),"Image"))||undefined)O(N,"src",X(X(D.blindBoxCityList)[$A]).Image||"")},A2);E("view",{},(N,C)=>{if(C)L(N,"tag")},B2)},m1=(C,T,E)=>{E("li",{},(N,C)=>{},n1);E("li",{},(N,C)=>{},t1);E("li",{},(N,C)=>{},z1)},l1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-lottery-city-swiper-item-wrap")},m1)};E("swiper-item",{},(N,C)=>{},l1)},e1=(C,T,E,B,F)=>{F([0,3,6],"index",U?Q.a([]):undefined,null,f1)},d1=(C,T,E)=>{E("swiper",{},(N,C)=>{if(C)L(N,"pop-lottery-city-swiper-container");if(C)O(N,"autoplay",true);if(C)O(N,"circular",true);if(C||K||undefined)O(N,"interval",1500);if(C||K||undefined)O(N,"duration",500);if(C)O(N,"next-margin","-8px")},e1)},j1=(C)=>{},i1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-an.png")},j1)},k1=(C)=>{},h1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},i1);E("text",{},(N,C)=>{if(C)L(N,"icon-light")},k1)},l1=(C,T)=>{C?T("12306积分兑免费车票"):T()},g1=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-submit");if(C)O(N,"bindtap","onClickBlindBoxJumpBtn")},h1);E("view",{},(N,C)=>{if(C)L(N,"tag")},l1)},m1=(C)=>{},T1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"blind-box-background")},U1);E("view",{},(N,C)=>{if(C)L(N,"assist-info")},V1);E("view",{},(N,C)=>{if(C)L(N,"pop-mid-hd")},Y1);E("ul",{},(N,C)=>{if(C)L(N,"pop-lottery-city")},d1);E("view",{},(N,C)=>{if(C)L(N,"pop-mid-botm")},g1);E("text",{},(N,C)=>{if(C)L(N,"icon-closed");if(C)O(N,"bindtap","hideBackdrop")},m1)},S1=(C,T,E)=>{if(R1===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid pop-lottery")},T1)}},n1,q1=(C)=>{},s1=(C)=>{},t1=(C,T)=>{C||K||!!U.GrabAccelNumber||undefined?T(Y("您的好友已获得"+Y(D.GrabAccelNumber)+"个助力包")):T()},r1=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-zlcg.png")},s1);E("text",{},(N,C)=>{},t1)},u1=(C)=>{},v1=(C)=>{},p1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"special-arm-background")},q1);E("view",{},(N,C)=>{if(C)L(N,"assist-info");if(C)R.y(N,"width:330px;")},r1);E("view",{},(N,C)=>{if(C)L(N,"special-arm-btn");if(C)O(N,"bindtap","onClickSpecialArmJumpBtn")},u1);E("text",{},(N,C)=>{if(C)L(N,"icon-closed");if(C)O(N,"bindtap","hideBackdrop")},v1)},o1=(C,T,E)=>{if(n1===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid pop-lottery");if(C)R.y(N,"width:330px;height:379px;")},p1)}},w1,z1=(C)=>{},B2=(C)=>{},C2=(C,T)=>{C||K||!!U.GrabAccelNumber||undefined?T(Y("您的好友已获得"+Y(D.GrabAccelNumber)+"个助力包")):T()},A2=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"mode","aspectFit");if(C)O(N,"src","https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/img-zlcg.png")},B2);E("text",{},(N,C)=>{},C2)},D2=(C)=>{},E2=(C)=>{},y1=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"replace-seat-background")},z1);E("view",{},(N,C)=>{if(C)L(N,"assist-info")},A2);E("view",{},(N,C)=>{if(C)L(N,"replace-seat-btn");if(C)O(N,"bindtap","onClickReplaceSeatJumpBtn")},D2);E("text",{},(N,C)=>{if(C)L(N,"icon-closed");if(C)O(N,"bindtap","hideBackdrop")},E2)},x1=(C,T,E)=>{if(w1===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid pop-lottery");if(C)R.y(N,"height:384.5px;")},y1)}},F2,H2,I2=(C,T,E,B,F,S,J)=>{var $A=I(H2);if(H2&&$A)$A(R,C,{lostUserPopType:"robshare",lostUserPopDetail:D.lostUserPopDetail,GrabAccelNumber:D.GrabAccelNumber},K||(U?{lostUserPopDetail:U.lostUserPopDetail,GrabAccelNumber:U.GrabAccelNumber}:Object.create(null))).C(C,T,E,B,F,S,J)},G2=(C,T,E,B,F,S,J)=>{if(F2===1){H2="lostUserPop";B(H2,I2)}},J2,N2,P2=(C)=>{},Q2=(C)=>{},O2=(C,T,E)=>{if(N2===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popCouponHdSrc")||undefined)O(N,"src",X(D.themeConfig).popCouponHdSrc||"")},P2)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||undefined)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png?v=23011220")},Q2)}},S2=(C,T)=>{var $A=D.isSuperVip||D.OrderUserIsSuperMember;var $B=D.curPkgIdx;var $C=D.curPkgIdx;C||K||!!(U.isSuperVip||U.OrderUserIsSuperMember||($A?!!(U.curPkgIdx||Z(U.accePackages,$B))||undefined:!!U.curPkgIdx||Z(U.accePackages,$C)))||undefined?T(Y("好友获得"+Y($A?X(D.accePackages)[$B]*2:X(D.accePackages)[$C])+"个助力包，您的奖励可翻倍")):T()},V2=(C,W2,X2,Y2,Z2,a2,T,E,B)=>{var b2,e2=(C,T)=>{C||K||Z(Y2,"Price")?T(Y(X(W2).Price)):T()},d2=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"s")},e2);C?T("元"):T()},f2=(C,T)=>{C||K||Z(Y2,"Tittle")?T(Y(X(W2).Tittle)):T()},c2=(C,T,E)=>{if(b2===1){E("view",{},(N,C)=>{if(C)L(N,"t")},d2);E("view",{},(N,C)=>{if(C)L(N,"x")},f2)}};b2=X(W2).SubType==1?1:0;B(b2,c2)},U2=(C,T,E,B,F)=>{F(D.couponItemList||[],null,U?!!(U.couponItemList||Q.a([]))||undefined:undefined,null,V2)},W2=(C,T)=>{C?T("面额翻倍"):T()},Y2=(C,Z2,a2,b2,c2,d2,T,E,B)=>{var e2,h2=(C,T)=>{C||K||Z(b2,"Price")?T(Y(X(Z2).Price)):T()},g2=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"s")},h2);C?T("元"):T()},i2=(C,T)=>{C||K||Z(b2,"Tittle")?T(Y(X(Z2).Tittle)):T()},f2=(C,T,E)=>{if(e2===1){E("view",{},(N,C)=>{if(C)L(N,"t")},g2);E("view",{},(N,C)=>{if(C)L(N,"x")},i2)}};e2=X(Z2).SubType==2?1:0;B(e2,f2)},X2=(C,T,E,B,F)=>{F(D.couponItemList||[],null,U?!!(U.couponItemList||Q.a([]))||undefined:undefined,null,Y2)},T2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item star");var $A=X(D.themeConfig).couponSrc;if(C||K||!!(Z(U.themeConfig,"couponSrc")||($A?Z(U.themeConfig,"couponSrc"):undefined))||undefined)R.y(N,"background-image:url("+Y($A?X(D.themeConfig).couponSrc:"https://pic.c-ctrip.com/train/wechat/robshare/pop-fanbei-star.png")+");")},U2);E("view",{},(N,C)=>{if(C)L(N,"mid")},W2);E("view",{},(N,C)=>{if(C)L(N,"item end")},X2)},Z2,b2=(C,T)=>{C?T("分享立即翻倍"):T()},c2=(C,T)=>{C?T("分享立即翻倍"):T()},a2=(C,T,E)=>{if(Z2===1){E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C||K||!!(Z(U.themeConfig,"btnSrc")||Z(U.themeConfig,"couponColor"))||undefined)R.y(N,"background-image:url("+Y(X(D.themeConfig).btnSrc)+");color:"+Y(X(D.themeConfig).couponColor));var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)O(N,"catchtap","saveAndShowPost");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)R.d(N,"share","double");if(C)R.d(N,"ubtKey","c_train_wx_robshare_recievecoupon_double")},b2)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png);color:#fff");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)O(N,"catchtap","saveAndShowPost");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)R.d(N,"share","double");if(C)R.d(N,"ubtKey","c_train_wx_robshare_recievecoupon_double")},c2)}},R2=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},S2);E("view",{},(N,C)=>{if(C)L(N,"jiasu-fanbei-bd")},T2);Z2=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(Z2,a2)},d2=(C)=>{},M2=(C,T,E,B)=>{N2=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(N2,O2);E("view",{},(N,C)=>{if(C)L(N,"jiasu-fanbei-box")},R2);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"catchtap","receiveAndSubcribe");if(C)R.d(N,"subtype","1");if(C)R.d(N,"activitycode","9103c8c82514f39d8360c7430c4ee557");if(C)R.d(N,"ubtKey","c_train_wx_robshare_recievecoupon_single")},d2)},L2=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"pop-jiasu-result "+Y($A?"chunyun":""))},M2)},K2=(C,T,E)=>{if(J2===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid")},L2)}},e2,k2=(C,T)=>{C?T("助力还未成功"):T()},l2=(C)=>{},j2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-status")},k2);E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-blue-title");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/tit_jiucha.png")},l2)},n2,p2=(C)=>{},o2=(C,T,E)=>{if(n2===1){E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-qr-code");if(C||K||U.qiweiQRCode)O(N,"src",D.qiweiQRCode);if(C)O(N,"show-menu-by-longpress",true)},p2)}},m2=(C,T,E,B)=>{n2=D.showQiweiQRCode?1:0;B(n2,o2)},q2=(C,T)=>{C?T("长按添加企微，即可助力成功"):T()},s2=(C)=>{},r2=(C,T,E)=>{C?T("\n                添加未通过？点我更换二维码\n                "):T();E("image",{},(N,C)=>{if(C)L(N,"icon-right-arrow");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/ic_arrow.png")},s2)},i2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"left-top-title")},j2);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-qr-code-box")},m2);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-bottom-desc")},q2);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-bottom-tip");if(C)O(N,"bindtap","generateQiweiQRcode")},r2)},t2=(C)=>{},h2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei add-qiwei-assist")},i2);E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-icon-close");if(C)O(N,"bindtap","hideAddQiwei");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/ic_close.png")},t2)},g2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei-content")},h2)},f2=(C,T,E)=>{if(e2===1){E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei-box")},g2)}},u2,A3=(C,T)=>{C?T("助力成功"):T()},B3=(C)=>{},z2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-status")},A3);E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-blue-title after-success-blue-title");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/tit_changan.png")},B3)},D3,F3=(C)=>{},E3=(C,T,E)=>{if(D3===1){E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-qr-code");if(C||K||U.qiweiQRCode)O(N,"src",D.qiweiQRCode);if(C)O(N,"show-menu-by-longpress",true)},F3)}},C3=(C,T,E,B)=>{D3=D.showQiweiQRCode?1:0;B(D3,E3)},G3=(C,T)=>{C?T("长按添加小助手"):T()},I3=(C)=>{},H3=(C,T,E)=>{C?T("\n                添加未通过？点我更换二维码\n                "):T();E("image",{},(N,C)=>{if(C)L(N,"icon-right-arrow");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/ic_arrow.png")},I3)},y2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"left-top-title")},z2);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-qr-code-box after-success-qr-code-box")},C3);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-bottom-desc")},G3);E("view",{},(N,C)=>{if(C)L(N,"add-qiwei-bottom-tip");if(C)O(N,"bindtap","generateQiweiQRcode")},H3)},J3=(C)=>{},x2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei add-qiwei-assist after-success-add-qiwei")},y2);E("image",{},(N,C)=>{if(C)L(N,"add-qiwei-icon-close");if(C)O(N,"bindtap","hideAddQiwei");if(C)O(N,"src","https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/ic_close.png")},J3)},w2=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei-content")},x2)},v2=(C,T,E)=>{if(u2===1){E("view",{},(N,C)=>{if(C)L(N,"pop-add-qiwei-box")},w2)}},K3,P3=(C)=>{},R3=(C,T)=>{C?T("去视频号下方互动即可助力"):T()},Q3=(C,T,E)=>{E("view",{},(N,C)=>{},R3)},S3=(C,T)=>{C?T("去助力"):T()},O3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-img")},P3);E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-desc")},Q3);E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-btn");if(C)O(N,"bindtap","likeVideoAssist")},S3)},T3=(C)=>{},N3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-like-video")},O3);E("view",{},(N,C)=>{if(C)L(N,"ifont-close");if(C)O(N,"bindtap","hideLikeVideoModal")},T3)},M3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-content")},N3)},L3=(C,T,E)=>{if(K3===1){E("view",{},(N,C)=>{if(C)L(N,"pop-like-video-box")},M3)}},U3,X3=(C,T)=>{C?T("您已经助力过了哦~"):T()},Z3=(C)=>{},a3=(C,T)=>{C?T("求帮忙转发，我只差一点就能抢到票了"):T()},Y3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"avatar");if(C||K||!!U.selfAvatar||undefined)R.y(N,"background: url("+Y(D.selfAvatar||"https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png")+") no-repeat;background-size: 100% 100%;")},Z3);E("view",{},(N,C)=>{if(C)L(N,"tips")},a3)},b3=(C,T)=>{C?T("转发到好友群，抢票成功率更高哦~"):T()},c3=(C)=>{},d3=(C)=>{},W3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"hd")},X3);E("view",{},(N,C)=>{if(C)L(N,"bd");if(C)R.y(N,"position:absolute;")},Y3);E("view",{},(N,C)=>{if(C)L(N,"txt")},b3);E("button",{},(N,C)=>{if(C)L(N,"btn");var $A=X(D.themeConfig).open&&D.isInActivityTime&&X(D.themeConfig).secondShareBtnImg;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||Z(U.themeConfig,"secondShareBtnImg"))||($A?!!Z(U.themeConfig,"secondShareBtnImg")||undefined:undefined))R.y(N,$A?"background-image: url("+X(D.themeConfig).secondShareBtnImg+")":"");var $B=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($B?undefined:undefined))O(N,"open-type",$B?"":"share");if(C)O(N,"catchtap","saveAndShowPost");if(C)R.d(N,"ubtKey","train_grab_noacccsharebtn")},c3);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},d3)},V3=(C,T,E)=>{if(U3===1){E("view",{},(N,C)=>{if(C)L(N,"pop-share-guide");var $A=X(D.themeConfig).open&&D.isInActivityTime&&X(D.themeConfig).secondShareSrc;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||Z(U.themeConfig,"secondShareSrc")||($A?Z(U.themeConfig,"secondShareSrc"):undefined))||undefined)R.y(N,"background-image:url("+Y($A?X(D.themeConfig).secondShareSrc:"https://images3.c-ctrip.com/train/dulujie/bg1@3x.png")+")")},W3)}},h3=(C)=>{},i3=(C,T)=>{C?T("活动规则"):T()},g3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ifont-closed-line")},h3);E("text",{},(N,C)=>{if(C)L(N,"ruleCard-main-title")},i3)},k3=(C,l3,m3,n3,o3,p3,T,E)=>{var q3=(C,T)=>{C||K||n3?T(Y(l3)):T()};E("view",{},(N,C)=>{if(C)L(N,"ruleCard-main-item")},q3)},j3=(C,T,E,B,F)=>{F(D.reshareRuleList||[],null,U?!!(U.reshareRuleList||Q.a([]))||undefined:undefined,null,k3)},f3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"ruleCard-main-head")},g3);E("view",{},(N,C)=>{if(C)L(N,"ruleCard-main-body scroll")},j3)},e3=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.showMask==="reshareRule";if(C||K||!!(U.showMask||($A?undefined:undefined))||undefined)L(N,"ruleCard-main pop-botm "+Y($A?"active":""))},f3)},l3,o3=(C,T)=>{C?T("购票权益礼包"):T()},q3=(C,T)=>{C?T("元"):T()},p3=(C,T,E)=>{C||K||Z(U.newCustomerRightInfo,"OriginPrice")?T(Y(X(D.newCustomerRightInfo).OriginPrice)):T();E("span",{},(N,C)=>{},q3)},r3=(C)=>{},s3=(C)=>{},n3=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},o3);E("text",{},(N,C)=>{if(C)L(N,"price")},p3);E("button",{},(N,C)=>{if(C)O(N,"bindtap","loginAndReceiveRights")},r3);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},s3)},m3=(C,T,E)=>{if(l3===1){E("view",{},(N,C)=>{if(C)L(N,"pop-xinke-bag")},n3)}},u3,w3=(C,T)=>{C?T("我知道了"):T()},v3=(C,T,E)=>{if(u3===1){E("button",{},(N,C)=>{if(C)L(N,"r-bg-btn-submit");if(C)O(N,"bindtap","onClickGoToBuyTicket")},w3)}},t3=(C,T,E,B)=>{u3=D.showMask==="newGuestRightPop"?1:0;B(u3,v3)},x3,B4=(C)=>{},A4=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||!!U.robSharePic||undefined)O(N,"src",D.robSharePic||"");if(C)O(N,"mode","widthFix")},B4)},C4,E4=(C,T)=>{C?T("图片已保存至手机，快去分享吧"):T()},D4=(C,T,E)=>{if(C4===1){E("view",{},(N,C)=>{if(C)L(N,"info")},E4)}},F4=(C)=>{},z3=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-share-qrcode-bd")},A4);C4=D.showMask!=="showShareImageWithoutSave"?1:0;B(C4,D4);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");var $A=D.showMask==="showShareImageWithoutSave";if(C||K||!!U.showMask||($A?undefined:undefined))R.y(N,$A?"bottom: -60rpx;":"");if(C)O(N,"bindtap","hideShareImage")},F4)},y3=(C,T,E)=>{if(x3===1){E("view",{},(N,C)=>{if(C)L(N,"pop-share-qrcode")},z3)}},G4=(C)=>{},H4=(C)=>{},I4,L4=(C)=>{},N4=(C,T)=>{C?T("高峰期火车购票提醒"):T()},O4=(C,T)=>{C?T("及时获取火车购票动态，出行无忧"):T()},M4=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},N4);E("view",{},(N,C)=>{if(C)L(N,"txt")},O4)},P4=(C,T)=>{C?T("一键开启"):T()},Q4=(C)=>{},K4=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"subs-icon");if(C)O(N,"src","https://images3.c-ctrip.com/train/2021/xiaochengxu/8.37.4/xiaoxidingyue/xiaoxi_bar_lingdang@3x.png")},L4);E("view",{},(N,C)=>{if(C)L(N,"cont")},M4);E("button",{},(N,C)=>{if(C)L(N,"subs-btn");if(C)O(N,"bindtap","onClickSubscribeTicket")},P4);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed-line");if(C)O(N,"bindtap","hideSubscribeTemp")},Q4)},J4=(C,T,E)=>{if(I4===1){E("view",{},(N,C)=>{if(C)L(N,"subscribe-box");var $A=D.isIphoneX;if(C||K||!!(U.isIphoneX||($A?undefined:undefined))||undefined)R.y(N,"padding-bottom: "+Y($A?"34rpx":0))},K4)}},S4,V4=(C)=>{},W4=(C)=>{},U4=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"loading-circle")},V4);E("view",{},(N,C)=>{if(C)L(N,"loading-light")},W4)},T4=(C,T,E)=>{if(S4===1){E("view",{},(N,C)=>{if(C)L(N,"loading-box")},U4)}},Y4,c4,e4=(C,T)=>{C?T("助力积分"):T()},d4=(C,T,E)=>{if(c4===1){E("view",{},(N,C)=>{if(C)L(N,"jifen-link");if(C)O(N,"bindtap","goJifenIndexPage");if(C)R.d(N,"type","1")},e4)}},f4,h4=(C)=>{},i4=(C)=>{},g4=(C,T,E)=>{if(f4===1){E("image",{},(N,C)=>{if(C)L(N,"top-img");if(C||K||Z(U.themeConfig,"topSrc"))O(N,"src",X(D.themeConfig).topSrc);if(C)O(N,"mode","widthFix")},h4)}else{E("image",{},(N,C)=>{if(C)L(N,"top-img");if(C)O(N,"src","https://pic.c-ctrip.com/train/wechat/robshare/top-bg-jiasu.png");if(C)O(N,"mode","widthFix")},i4)}},j4=(C)=>{},l4,o4=(C,T)=>{C||K||U.ArriveStation?T(Y(D.ArriveStation)):T()},n4=(C,T,E)=>{C?T("开往"):T();E("span",{},(N,C)=>{if(C)L(N,"city")},o4);C?T("的火车票"):T()},m4=(C,T,E)=>{if(l4===1){E("text",{},(N,C)=>{if(C)L(N,"l")},n4)}},p4=(C)=>{},k4=(C,T,E,B)=>{l4=D.ArriveStation?1:0;B(l4,m4);E("view",{},(N,C)=>{},p4)},b4=(C,T,E,B)=>{c4=!D.hideJifenFlag?1:0;B(c4,d4);f4=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(f4,g4);E("view",{},(N,C)=>{var $A=D.isAccelerating;var $B=D.acceOver;var $C=D.accePeopleCountLimted;if(C||K||!!(U.isAccelerating||($A?undefined:!!U.acceOver||($B?undefined:!!U.accePeopleCountLimted||($C?undefined:undefined))))||undefined)L(N,"jiasu-slogan "+Y($A?"help":$B?"finish":$C?"finish-4p":"suc"))},j4);E("view",{},(N,C)=>{if(C)L(N,"jiasu-tick")},k4)},q4,u4=(C)=>{},v4=(C)=>{},x4=(C,T)=>{C?T("候补购票"):T()},y4=(C,T)=>{C?T("余票监控"):T()},w4=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item")},x4);E("view",{},(N,C)=>{if(C)L(N,"item")},y4)},t4=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"img-std")},u4);E("text",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","showHBIntro")},v4);E("span",{},(N,C)=>{if(C)L(N,"rbox")},w4)},A5=(C,T)=>{C||K||!!U.SpeedLevelName||undefined?T(Y("当前速度："+Y(D.SpeedLevelName))):T()},C5,E5,H5,J5=(C,T)=>{C?T("\n                                帮TA分享\n                            "):T()},I5=(C,T,E)=>{if(H5===1){E("button",{},(N,C)=>{if(C)L(N,"btn-help");if(C)O(N,"hover-class","btn-help_hover");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.d(N,"ubtKey","c_train_wx_robsharenew_share");if(C)R.i(N,"share-btn")},J5)}},G5=(C,T,E,B)=>{H5=D.isCtripApp&&!D.isSubOrder?1:0;B(H5,I5)},K5=(C,T)=>{C?T("\n                            帮TA分享\n                        "):T()},F5=(C,T,E)=>{if(E5===1){E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","showShareMenuSubmit");if(C)O(N,"report-submit","true")},G5)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-help");if(C)O(N,"hover-class","btn-help_hover");if(C)O(N,"catchtap","saveAndShowPost");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)R.d(N,"ubtKey","c_train_wx_robsharenew_share");if(C)R.d(N,"share","more")},K5)}},D5=(C,T,E,B)=>{if(C5===1){E5=D.isCtripApp&&!D.isSubOrder?1:0;B(E5,F5)}},B5=(C,T,E,B)=>{C5=!(D.isAccelerating&&D.acceState==0)&&D.canShare&&D.isAccelerating&&D.LightningLevel<5?1:0;B(C5,D5)},z4=(C,T,E,B,F,S,J)=>{E("text",{},(N,C)=>{},A5);J(B5)},M5,P5=(C,T)=>{C||K||!!Z(U.skylineNextLevel,"colorTextOfNextLevel")||undefined?T(Y(" "+Y(X(D.skylineNextLevel).colorTextOfNextLevel))):T()},O5=(C,T,E)=>{C||K||Z(U.skylineNextLevel,"prevTextOfNextLevel")?T(Y(X(D.skylineNextLevel).prevTextOfNextLevel)):T();E("span",{},(N,C)=>{if(C||K||!!Z(U.skylineNextLevel,"colorOfNextLevel")||undefined)R.y(N,"color:"+Y(X(D.skylineNextLevel).colorOfNextLevel))},P5);C||K||Z(U.skylineNextLevel,"nextTextOfNextLevel")?T(Y(X(D.skylineNextLevel).nextTextOfNextLevel)):T()},Q5=(C,T)=>{C||K||U.nextLevel?T(Y(D.nextLevel)):T()},N5=(C,T,E)=>{if(M5===1){E("text",{},(N,C)=>{},O5)}else{E("text",{},(N,C)=>{},Q5)}},L5=(C,T,E,B)=>{M5=D.canRichText&&D.skylineNextLevel?1:0;B(M5,N5)},T5=(C,U5,V5,W5,X5,Y5,T,E)=>{var Z5=(C,T)=>{C||K||!!W5||undefined?T(Y("\n                        "+Y(U5)+"\n                    ")):T()};E("view",{},(N,C)=>{var $A=V5+1==D.LightningLevel;if(C||K||!!(X5||U.LightningLevel||($A?undefined:undefined))||undefined)L(N,"item "+Y($A?"current":""))},Z5)},S5=(C,T,E,B,F)=>{F(["低速","快速","高速","极速","光速","VIP"],"index",U?Q.a([]):undefined,null,T5)},W5=(C)=>{},V5=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"item-background");if(C||K||U.progressIconStyle)R.y(N,D.progressIconStyle)},W5)},U5=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item");var $A=D.LightningLevel-1;if(C||K||!!(U.LightningLevel||Z(Q.a([]),$A))||undefined)R.y(N,"background-size: 100% 100%;width:"+Y(X(["4%","20%","40%","60%","80%","97.5%"])[$A]))},V5)},R5=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"qp-speed-stage")},S5);E("view",{},(N,C)=>{var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($A?undefined:undefined))||undefined)L(N,"qp-speed-line "+Y($A?"qp-speed-line-chunyun":""))},U5)},Y5=(C,T)=>{C||K||U.SpeedLevelName?T(Y(D.SpeedLevelName)):T()},a5,d5=(C,T)=>{C||K||!!Z(U.skylineNextLevel,"colorTextOfNextLevel")||undefined?T(Y(" "+Y(X(D.skylineNextLevel).colorTextOfNextLevel))):T()},c5=(C,T,E)=>{C||K||Z(U.skylineNextLevel,"prevTextOfNextLevel")?T(Y(X(D.skylineNextLevel).prevTextOfNextLevel)):T();E("span",{},(N,C)=>{if(C||K||!!Z(U.skylineNextLevel,"colorOfNextLevel")||undefined)R.y(N,"color:"+Y(X(D.skylineNextLevel).colorOfNextLevel))},d5);C||K||Z(U.skylineNextLevel,"nextTextOfNextLevel")?T(Y(X(D.skylineNextLevel).nextTextOfNextLevel)):T()},e5=(C,T)=>{C||K||U.nextLevel?T(Y(D.nextLevel)):T()},b5=(C,T,E)=>{if(a5===1){E("text",{},(N,C)=>{},c5)}else{E("text",{},(N,C)=>{},e5)}},Z5=(C,T,E,B)=>{a5=D.canRichText&&D.skylineNextLevel?1:0;B(a5,b5)},X5=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},Y5);E("view",{},(N,C)=>{if(C)L(N,"txt")},Z5)},f5,h5=(C,T)=>{C||K||!!U.UnableSpeedReason||undefined?T(Y("\n                "+Y(D.UnableSpeedReason)+"\n            ")):T()},g5=(C,T,E)=>{if(f5===1){E("view",{},(N,C)=>{if(C)L(N,"txt-warn")},h5)}},i5,k5=(C,T)=>{C?T("\n                助力达到上限\n            "):T()},j5=(C,T,E)=>{if(i5===1){E("view",{},(N,C)=>{if(C)L(N,"txt-warn");if(C)R.y(N,"color: #666666;")},k5)}},m5,q5,t5=(C,T)=>{C?T("\n                                一键去点赞帮TA助力\n                            "):T()},u5,w5=(C,T)=>{C?T("助力再送携程积分"):T()},v5=(C,T,E)=>{if(u5===1){E("text",{},(N,C)=>{if(C)L(N,"tag-jifen")},w5)}},s5=(C,T,E,B)=>{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","likeVideoAssist");if(C)R.i(N,"c_train_wx_robsharenew_acce")},t5);u5=!D.hideJifenFlag?1:0;B(u5,v5)},y5,A6,C6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},D6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},E6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},B6=(C,T,E)=>{if(A6===1){E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","acce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},C6)}else if(A6===2){E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserProfileAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},D6)}else{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},E6)}},F6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},z5=(C,T,E,B)=>{if(y5===1){A6=D.userInfo?1:D.canIUseGetUserProfile?2:0;B(A6,B6)}else{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserPhoneAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},F6)}},G6,I6=(C,T)=>{C?T("助力再送携程积分"):T()},H6=(C,T,E)=>{if(G6===1){E("text",{},(N,C)=>{if(C)L(N,"tag-jifen")},I6)}},x5=(C,T,E,B)=>{y5=D.isLogin?1:0;B(y5,z5);G6=!D.hideJifenFlag?1:0;B(G6,H6)},K6,M6,O6=(C,T)=>{C?T("\n                                    一键添加企微帮TA助力\n                                "):T()},P6=(C,T)=>{C?T("\n                                    一键添加企微帮TA助力\n                                "):T()},Q6=(C,T)=>{C?T("\n                                    一键添加企微帮TA助力\n                                "):T()},N6=(C,T,E)=>{if(M6===1){E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","addQiweiAssist");if(C)R.i(N,"c_train_wx_robsharenew_acce")},O6)}else if(M6===2){E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserInfoAndAddQiweiAssist");if(C)R.i(N,"c_train_wx_robsharenew_acce")},P6)}else{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAddQiweiAssist");if(C)R.i(N,"c_train_wx_robsharenew_acce")},Q6)}},R6=(C,T)=>{C?T("\n                                    一键帮TA助力\n                                "):T()},L6=(C,T,E,B)=>{if(K6===1){M6=D.userInfo?1:D.canIUseGetUserProfile?2:0;B(M6,N6)}else{E("button",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"btn-go "+Y($A?"btn-guoqing":""));var $B=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($B?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$B?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserPhoneAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},R6)}},S6,U6=(C,T)=>{C?T("助力再送携程积分"):T()},T6=(C,T,E)=>{if(S6===1){E("text",{},(N,C)=>{if(C)L(N,"tag-jifen")},U6)}},J6=(C,T,E,B)=>{K6=D.isLogin?1:0;B(K6,L6);S6=!D.hideJifenFlag?1:0;B(S6,T6)},W6,Y6,a6=(C,T)=>{C?T("\n                                    一键超级助力\n                                "):T()},b6=(C,T)=>{C?T("\n                                    一键超级助力\n                                "):T()},c6=(C,T)=>{C?T("\n                                    一键超级助力\n                                "):T()},Z6=(C,T,E)=>{if(Y6===1){E("button",{},(N,C)=>{if(C)L(N,"btn-vip");if(C)O(N,"hover-class","btn-vip_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","acce");if(C)R.d(N,"ubtKey","c_train_wx_robshare_super_double");if(C)R.i(N,"c_train_wx_robsharenew_acce")},a6)}else if(Y6===2){E("button",{},(N,C)=>{if(C)L(N,"btn-vip");if(C)O(N,"hover-class","btn-vip_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserProfileAndAcce");if(C)R.d(N,"ubtKey","c_train_wx_robshare_super_double");if(C)R.i(N,"c_train_wx_robsharenew_acce")},b6)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-vip");if(C)O(N,"hover-class","btn-vip_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce");if(C)R.d(N,"ubtKey","c_train_wx_robshare_super_double");if(C)R.i(N,"c_train_wx_robsharenew_acce")},c6)}},d6=(C,T)=>{C?T("助力包翻倍"):T()},e6=(C,T)=>{C?T("\n                                    一键超级助力\n                                "):T()},f6=(C,T)=>{C?T("助力包翻倍"):T()},X6=(C,T,E,B)=>{if(W6===1){Y6=D.userInfo?1:D.canIUseGetUserProfile?2:0;B(Y6,Z6);E("text",{},(N,C)=>{if(C)L(N,"tag-vip")},d6)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-vip");if(C)O(N,"hover-class","btn-vip_hover");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserPhoneAndAcce");if(C)R.d(N,"ubtKey","c_train_wx_robshare_super_double");if(C)R.i(N,"c_train_wx_robsharenew_acce")},e6);E("text",{},(N,C)=>{if(C)L(N,"tag-vip")},f6)}},V6=(C,T,E,B)=>{W6=D.isLogin?1:0;B(W6,X6)},r5=(C,T,E)=>{if(q5===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn")},s5)}else if(q5===2){E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn")},x5)}else if(q5===3){E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn")},J6)}else{E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn-vip")},V6)}},p5=(C,T,E,B)=>{q5=!D.isSuperVip&&!D.OrderUserIsSuperMember&&D.sceneType==="K"&&(D.isAccelerating&&D.acceState==0&&D.sceneTypeIsShow||!D.isLogin)?1:!D.isSuperVip&&!D.OrderUserIsSuperMember&&(D.alreadyAddQiwei||D.addQiweiStreamAb==="A"||!X(D.addQiweiConfig).open||D.sceneType!=="L")?2:D.isTrainApp&&!D.isSuperVip&&!D.OrderUserIsSuperMember&&D.addQiweiStreamAb==="B"&&X(D.addQiweiConfig).open&&!D.alreadyAddQiwei&&D.sceneType==="L"?3:0;B(q5,r5)},o5=(C,T,E,B,F,S,J)=>{J(p5)},g6,k6=(C,T)=>{C||K||Z(U.lostUserPopDetail,"Price")?T(Y(X(D.lostUserPopDetail).Price)):T()},l6=(C)=>{},m6=(C)=>{},j6=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},k6);E("image",{},(N,C)=>{if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/wenan-liushi.png")},l6);E("view",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","toDetailPage");if(C||K||Z(U.lostUserPopDetail,"RuleUrl"))R.d(N,"url",X(D.lostUserPopDetail).RuleUrl)},m6)},p6=(C,q6,r6,s6,t6,u6,T,E)=>{var w6=(C)=>{},x6=(C,T)=>{C||K||Z(s6,"Title")?T(Y(X(q6).Title)):T()},y6=(C,T)=>{C||K||Z(s6,"SubTitle")?T(Y(X(q6).SubTitle)):T()},v6=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(s6,"Icon")||undefined)O(N,"src",X(q6).Icon||"")},w6);E("view",{},(N,C)=>{if(C)L(N,"title")},x6);E("view",{},(N,C)=>{if(C)L(N,"desc")},y6)};E("view",{},(N,C)=>{if(C)L(N,"gain-afass-item")},v6)},o6=(C,T,E,B,F)=>{F(X(D.lostUserPopDetail).EntranceGiftList||[],null,U?!!(Z(U.lostUserPopDetail,"EntranceGiftList")||Q.a([]))||undefined:undefined,null,p6)},n6=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(X(D.lostUserPopDetail).EntranceGiftList).length<4;if(C||K||!!(Z(Z(U.lostUserPopDetail,"EntranceGiftList"),"length")||($A?undefined:undefined))||undefined)L(N,"gain-afass-item-list "+Y($A?"gain-afass-flex":""))},o6)},i6=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},j6);E("scroll-view",{},(N,C)=>{if(C)L(N,"gain-afass-list");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false)},n6)},h6=(C,T,E)=>{if(g6===1){E("view",{},(N,C)=>{if(C)L(N,"gain-afass gain-afass-loss")},i6)}},q6,u6=(C,T)=>{C||K||Z(U.newCustomerRightInfoAfterAssist,"OriginPrice")?T(Y(X(D.newCustomerRightInfoAfterAssist).OriginPrice)):T()},v6=(C)=>{},w6=(C)=>{},t6=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},u6);E("image",{},(N,C)=>{if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/wenan-xinke.png")},v6);E("view",{},(N,C)=>{if(C)L(N,"ifont-qus");if(C)O(N,"bindtap","toDetailPage");if(C||K||Z(U.newCustomerRightInfoAfterAssist,"JumpUrl"))R.d(N,"url",X(D.newCustomerRightInfoAfterAssist).JumpUrl)},w6)},z6=(C,A7,B7,C7,D7,E7,T,E)=>{var G7=(C)=>{},H7=(C,T)=>{C||K||Z(C7,"Name")?T(Y(X(A7).Name)):T()},I7=(C,T)=>{C||K||Z(C7,"Desc")?T(Y(X(A7).Desc)):T()},F7=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(C7,"IconUrl")||undefined)O(N,"src",X(A7).IconUrl||"")},G7);E("view",{},(N,C)=>{if(C)L(N,"title")},H7);E("view",{},(N,C)=>{if(C)L(N,"desc")},I7)};E("view",{},(N,C)=>{if(C)L(N,"gain-afass-item")},F7)},y6=(C,T,E,B,F)=>{F(X(D.newCustomerRightInfoAfterAssist).RightList||[],null,U?!!(Z(U.newCustomerRightInfoAfterAssist,"RightList")||Q.a([]))||undefined:undefined,null,z6)},x6=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(X(D.newCustomerRightInfoAfterAssist).RightList).length<4;if(C||K||!!(Z(Z(U.newCustomerRightInfoAfterAssist,"RightList"),"length")||($A?undefined:undefined))||undefined)L(N,"gain-afass-item-list "+Y($A?"gain-afass-flex":""))},y6)},s6=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},t6);E("scroll-view",{},(N,C)=>{if(C)L(N,"gain-afass-list");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false)},x6)},r6=(C,T,E)=>{if(q6===1){E("view",{},(N,C)=>{if(C)L(N,"gain-afass gain-afass-new")},s6)}},D7=(C,T)=>{C?T("\n                                    去购票\n                                    "):T()},E7,G7=(C,T)=>{var $A=0;C||K||!!Z(Z(U.couponItemListCashBack,$A),"Price")||undefined?T(Y("返"+Y(X(X(D.couponItemListCashBack)[$A]).Price)+"元现金")):T()},F7=(C,T,E)=>{if(E7===1){E("view",{},(N,C)=>{if(C)L(N,"cashback-tag")},G7)}},C7=(C,T,E,B)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-go");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},D7);E7=X(D.couponItemListCashBack).length?1:0;B(E7,F7)},B7=(C,T,E)=>{E("view",{},(N,C)=>{},C7)},H7,K7,M7=(C,T)=>{C?T("分享至好友群,购票成功率更高"):T()},N7=(C,T)=>{C?T("分享至好友/群，享携程积分奖励"):T()},L7=(C,T,E)=>{if(K7===1){E("text",{},(N,C)=>{},M7)}else{E("text",{},(N,C)=>{},N7)}},J7=(C,T,E,B)=>{C?T("\n                            邀请好友为TA助力\n                            "):T();K7=D.hideJifenFlag?1:0;B(K7,L7)},I7=(C,T,E)=>{if(H7===1){E("button",{},(N,C)=>{if(C)L(N,"btn-line-go");if(C)R.y(N,"padding:12rpx 0 24rpx");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"catchtap","onClickReshare");if(C)O(N,"form-type","submit");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)R.d(N,"ubtKey","inviteFriendAssistClick");if(C)R.i(N,"c_train_wx_robsharenew_share")},J7)}},A7=(C,T,E,B)=>{E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","buyTicketSubmit");if(C)O(N,"report-submit","true")},B7);H7=D.hideShareInRobshare===0?1:0;B(H7,I7)},n5=(C,T,E,B)=>{if(m5===1){E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","acceSubmit");if(C)O(N,"report-submit","true")},o5)}else{g6=X(D.lostUserPopDetail).ShowLostUserRight?1:0;B(g6,h6);q6=X(D.newCustomerRightInfoAfterAssist).IsHaveRights?1:0;B(q6,r6);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn-line")},A7)}},l5=(C,T,E,B)=>{m5=D.isAccelerating&&D.acceState==0?1:0;B(m5,n5)},s4=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"qp-shuangtongdao")},t4);E("view",{},(N,C)=>{if(C)L(N,"tit");if(C)O(N,"hidden",true)},z4);E("view",{},(N,C)=>{if(C)L(N,"txt");if(C)O(N,"hidden",true)},L5);E("view",{},(N,C)=>{if(C)L(N,"qp-speed")},R5);E("view",{},(N,C)=>{if(C)L(N,"qp-hd")},X5);f5=D.UnableSpeedReason&&D.acceState!==0?1:0;B(f5,g5);i5=D.isAssistLimit&&!(D.UnableSpeedReason&&D.acceState!==0)?1:0;B(i5,j5);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn-box")},l5)},P7,R7=(C,T)=>{C?T("好友已成功抢到票，快去试试携程抢票吧~"):T()},Q7=(C,T,E)=>{if(P7===1){E("view",{},(N,C)=>{if(C)L(N,"suc")},R7)}},S7,U7=(C,T)=>{C?T("抢票已结束，快去试试携程抢票吧~"):T()},V7=(C,T)=>{C?T("抢票好友助力已结束，快试试携程抢票吧~"):T()},T7=(C,T,E)=>{if(S7===1){E("view",{},(N,C)=>{if(C)L(N,"done")},U7)}else if(S7===2){E("view",{},(N,C)=>{if(C)L(N,"done")},V7)}},Y7,b7=(C,T)=>{C?T("\n                            去购票\n                            "):T()},c7,e7=(C,T)=>{var $A=0;C||K||!!Z(Z(U.couponItemListCashBack,$A),"Price")||undefined?T(Y("返"+Y(X(X(D.couponItemListCashBack)[$A]).Price)+"元现金")):T()},d7=(C,T,E)=>{if(c7===1){E("view",{},(N,C)=>{if(C)L(N,"cashback-tag")},e7)}},a7=(C,T,E,B)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-go");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)O(N,"open-type","launchApp");if(C||K||U.launchAPPUrl)O(N,"app-parameter",D.launchAPPUrl);if(C)O(N,"binderror","launchAppError");if(C)R.i(N,"c_train_wx_robsharenew_gohome_app")},b7);c7=X(D.couponItemListCashBack).length?1:0;B(c7,d7)},g7=(C,T)=>{C?T("\n                            去购票\n                            "):T()},h7,j7=(C,T)=>{var $A=0;C||K||!!Z(Z(U.couponItemListCashBack,$A),"Price")||undefined?T(Y("返"+Y(X(X(D.couponItemListCashBack)[$A]).Price)+"元现金")):T()},i7=(C,T,E)=>{if(h7===1){E("view",{},(N,C)=>{if(C)L(N,"cashback-tag")},j7)}},f7=(C,T,E,B)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-go");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"hover-class","btn-go_hover");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},g7);h7=X(D.couponItemListCashBack).length?1:0;B(h7,i7)},Z7=(C,T,E)=>{if(Y7===1){E("view",{},(N,C)=>{},a7)}else{E("view",{},(N,C)=>{},f7)}},X7=(C,T,E,B)=>{Y7=D.fromApp&&X(D.abtest).launchAppAbTest==="B"&&!D.isCtripNew?1:0;B(Y7,Z7)},W7=(C,T,E)=>{E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","buyTicketSubmit");if(C)O(N,"report-submit","true")},X7)},O7=(C,T,E,B)=>{P7=D.acceSuccess?1:0;B(P7,Q7);S7=D.acceOver?1:D.accePeopleCountLimted?2:0;B(S7,T7);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btn-line")},W7)},r4=(C,T,E)=>{if(q4===1){E("view",{},(N,C)=>{if(C)L(N,"qp-white");if(C)R.i(N,"qp-white")},s4)}else{E("view",{},(N,C)=>{if(C)L(N,"qp-white finish");if(C)R.i(N,"qp-white-finish")},O7)}},a4=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-top-box")},b4);q4=D.isAccelerating?1:0;B(q4,r4)},m7,o7=(C)=>{},p7=(C)=>{},n7=(C,T,E)=>{if(m7===1){E("image",{},(N,C)=>{if(C)L(N,"top-img");if(C||K||!!Z(U.themeConfig,"topSrc")||undefined)O(N,"src",X(D.themeConfig).topSrc||"");if(C)O(N,"mode","widthFix")},o7)}else{E("image",{},(N,C)=>{if(C)L(N,"top-img");if(C)O(N,"src","https://pic.c-ctrip.com/train/wechat/robshare/top-bg-chaoren.png");if(C)O(N,"mode","widthFix")},p7)}},r7=(C)=>{},q7=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.isAccelerating;var $B=D.acceOver;if(C||K||!!(U.isAccelerating||($A?undefined:!!U.acceOver||($B?undefined:undefined)))||undefined)L(N,"tit "+Y($A?"help":$B?"finish":"suc"))},r7)},t7,w7=(C,T)=>{C||K||U.ArriveStation?T(Y(D.ArriveStation)):T()},v7=(C,T,E)=>{C?T("开往"):T();E("span",{},(N,C)=>{if(C)L(N,"city")},w7);C?T("的火车票"):T()},u7=(C,T,E)=>{if(t7===1){E("text",{},(N,C)=>{if(C)L(N,"l")},v7)}},x7=(C)=>{},s7=(C,T,E,B)=>{t7=D.ArriveStation?1:0;B(t7,u7);E("view",{},(N,C)=>{},x7)},l7=(C,T,E,B)=>{m7=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(m7,n7);E("view",{},(N,C)=>{if(C)L(N,"jiasu-slogan")},q7);E("view",{},(N,C)=>{if(C)L(N,"jiasu-tick")},s7)},y7,D8=(C,T)=>{var $A=0;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"火力超人正在帮我买票")):T()},E8=(C,T)=>{var $A=0;C||K||!!Z(Z(U.robDescList,$A),"desc")||undefined?T(Y(X(X(D.robDescList)[$A]).desc||"给火力超人送火箭，可提升火力等级")):T()},C8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},D8);E("view",{},(N,C)=>{if(C)L(N,"txt")},E8)},B8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"cont")},C8)},H8=(C)=>{},G8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"line");var $A=D.currentLevel-1;if(C||K||!!(U.currentLevel||Z(Q.a([]),$A))||undefined)R.y(N,"width:"+Y(X(["4%","30%","50%","73%","100%"])[$A]))},H8)},J8=(C,K8,L8,M8,N8,O8,T,E)=>{var P8=(C,T)=>{C||K||!!Z(M8,"levelName")||undefined?T(Y("\n                        "+Y(X(K8).levelName)+"\n                    ")):T()};E("view",{},(N,C)=>{var $A=X(K8).Current;if(C||K||!!(Z(M8,"Current")||($A?undefined:undefined))||undefined)L(N,"item "+Y($A?"cur":""))},P8)},K8,M8=(C,T)=>{C||K||!!U.UnableSpeedReason||undefined?T(Y("\n                            "+Y(D.UnableSpeedReason)+"\n                        ")):T()},L8=(C,T,E)=>{if(K8===1){E("view",{},(N,C)=>{if(C)L(N,"txt-warn")},M8)}},I8=(C,T,E,B,F)=>{F(D.trainRangeList||[],null,U?!!(U.trainRangeList||Q.a([]))||undefined:undefined,null,J8);K8=D.UnableSpeedReason?1:0;B(K8,L8)},N8=(C,T)=>{C||K||!!U.acceleratePackageText||undefined?T(Y("\n                    "+Y(D.acceleratePackageText)+"\n                ")):T()},P8,S8,U8,W8,Y8=(C,T)=>{C?T("\n                                    一键支援火力\n                                "):T()},Z8=(C,T)=>{C?T("\n                                    一键支援火力\n                                "):T()},a8=(C,T)=>{C?T("\n                                    一键支援火力\n                                "):T()},X8=(C,T,E)=>{if(W8===1){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","acce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},Y8)}else if(W8===2){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserProfileAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},Z8)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},a8)}},b8=(C,T)=>{C?T("\n                                    一键支援火力\n                                "):T()},V8=(C,T,E,B)=>{if(U8===1){W8=D.userInfo?1:D.canIUseGetUserProfile?2:0;B(W8,X8)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserPhoneAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},b8)}},c8,e8=(C,T)=>{C?T("\n                                一键支援火力\n                            "):T()},f8=(C,T)=>{C?T("\n                                一键支援火力\n                            "):T()},d8=(C,T,E)=>{if(c8===1){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","getUserProfileAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},e8)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"form-type","submit");if(C)O(N,"bindtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce");if(C)R.i(N,"c_train_wx_robsharenew_acce")},f8)}},T8=(C,T,E,B)=>{if(S8===1){U8=D.isLogin?1:0;B(U8,V8)}else{c8=D.canIUseGetUserProfile?1:0;B(c8,d8)}},R8=(C,T,E,B)=>{S8=X(D.abtest).acceAbTest=="B"?1:0;B(S8,T8)},h8,k8,m8=(C,T)=>{C||K||U.wxDiscountTag?T(Y(D.wxDiscountTag)):T()},l8=(C,T,E)=>{if(k8===1){E("text",{},(N,C)=>{if(C)L(N,"tag")},m8)}},j8=(C,T,E,B)=>{C?T("\n                                    我也要买票\n                                    "):T();k8=D.wxDiscountTag?1:0;B(k8,l8)},o8,q8=(C,T)=>{C||K||U.wxDiscountTag?T(Y(D.wxDiscountTag)):T()},p8=(C,T,E)=>{if(o8===1){E("text",{},(N,C)=>{if(C)L(N,"tag")},q8)}},n8=(C,T,E,B)=>{C?T("\n                                    我也要买票\n                                    "):T();o8=D.wxDiscountTag?1:0;B(o8,p8)},i8=(C,T,E)=>{if(h8===1){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)O(N,"open-type","launchApp");if(C||K||U.launchAPPUrl)O(N,"app-parameter",D.launchAPPUrl);if(C)O(N,"binderror","launchAppError");if(C)R.i(N,"c_train_wx_robsharenew_gohome_app")},j8)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},n8)}},g8=(C,T,E,B)=>{h8=D.fromApp&&X(D.abtest).launchAppAbTest==="B"&&!D.isCtripNew?1:0;B(h8,i8)},r8=(C,T)=>{C?T("\n                            邀请其他人支援火力\n                        "):T()},Q8=(C,T,E)=>{if(P8===1){E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","acceSubmit");if(C)O(N,"report-submit","true")},R8)}else{E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","buyTicketSubmit");if(C)O(N,"report-submit","true")},g8);E("button",{},(N,C)=>{if(C)L(N,"btn-blue mt20");if(C)O(N,"bindtap","showShareMenu");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},r8)}},O8=(C,T,E,B)=>{P8=D.isAccelerating&&D.acceState==0?1:0;B(P8,Q8)},F8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-line")},G8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-label")},I8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-txt")},N8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btnbox")},O8)},A8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-hd")},B8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-bd")},F8)},t8,w8=(C,T)=>{var $A=1;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"火力超人已成功帮忙买到票")):T()},x8=(C,T)=>{var $A=1;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"有火力超人帮忙，买票更容易")):T()},v8=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},w8);E("view",{},(N,C)=>{if(C)L(N,"txt")},x8)},u8=(C,T,E)=>{if(t8===1){E("view",{},(N,C)=>{if(C)L(N,"finish-bd")},v8)}},y8,B9=(C,T)=>{var $A=2;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"火力超人-你的买票小助手")):T()},C9=(C,T)=>{var $A=2;C||K||!!Z(Z(U.robDescList,$A),"title")||undefined?T(Y(X(X(D.robDescList)[$A]).title||"有超人帮忙，买票更容易~")):T()},A9=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},B9);E("view",{},(N,C)=>{if(C)L(N,"txt")},C9)},z8=(C,T,E)=>{if(y8===1){E("view",{},(N,C)=>{if(C)L(N,"finish-bd")},A9)}},F9,I9,K9=(C,T)=>{C||K||U.wxDiscountTag?T(Y(D.wxDiscountTag)):T()},J9=(C,T,E)=>{if(I9===1){E("text",{},(N,C)=>{if(C)L(N,"tag")},K9)}},H9=(C,T,E,B)=>{C?T("\n                            去购票\n                            "):T();I9=D.wxDiscountTag?1:0;B(I9,J9)},L9=(C,T)=>{C?T("\n                            去购票\n                            "):T()},G9=(C,T,E)=>{if(F9===1){E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)O(N,"open-type","launchApp");if(C||K||U.launchAPPUrl)O(N,"app-parameter",D.launchAPPUrl);if(C)O(N,"binderror","launchAppError");if(C)R.i(N,"c_train_wx_robsharenew_gohome_app")},H9)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-orage");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime)||($A?Z(U.themeConfig,"btnStyle"):undefined))R.y(N,$A?X(D.themeConfig).btnStyle:"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/btn-go-default.png);");if(C)O(N,"bindtap","empty");if(C)O(N,"form-type","submit");if(C)R.i(N,"c_train_wx_robsharenew_gohome_mp")},L9)}},E9=(C,T,E,B)=>{F9=D.fromApp&&X(D.abtest).launchAppAbTest==="B"&&!D.isCtripNew?1:0;B(F9,G9)},D9=(C,T,E)=>{E("form",{},(N,C)=>{if(C)O(N,"bindsubmit","buyTicketSubmit");if(C)O(N,"report-submit","true")},E9)},s8=(C,T,E,B)=>{t8=D.acceSuccess?1:0;B(t8,u8);y8=D.acceOver?1:0;B(y8,z8);E("view",{},(N,C)=>{if(C)L(N,"jiasu-btnbox")},D9)},z7=(C,T,E)=>{if(y7===1){E("view",{},(N,C)=>{if(C)L(N,"white-box jiasu-box")},A8)}else{E("view",{},(N,C)=>{if(C)L(N,"white-box finish-box suc")},s8)}},k7=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-top-box")},l7);y7=D.isAccelerating?1:0;B(y7,z7)},Z4=(C,T,E)=>{if(Y4===1){E("view",{},(N,C)=>{if(C)L(N,"preFeat")},a4)}else{E("view",{},(N,C)=>{if(C)L(N,"newfeat")},k7)}},M9,P9,S9,W9=(C)=>{},X9=(C)=>{},Y9=(C)=>{},Z9,d9=(C)=>{},e9,g9=(C)=>{},f9=(C,T,E)=>{if(e9===1){E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title2");if(C||K||U.calendarTitle2)O(N,"src",D.calendarTitle2);if(C)O(N,"mode","heightFix")},g9)}},h9,j9=(C,T)=>{C||K||U.daysDiff?T(Y(D.daysDiff)):T()},i9=(C,T,E)=>{if(h9===1){E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-day number-zx2");if(C||K||!!Z(U.calendarConfig,"dayTextColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).dayTextColor))},j9)}},k9=(C)=>{},c9=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title1");if(C||K||U.calendarTitle1)O(N,"src",D.calendarTitle1);if(C)O(N,"mode","heightFix")},d9);e9=D.calendarTitle2?1:0;B(e9,f9);h9=D.countdownFlag?1:0;B(h9,i9);E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title3");if(C||K||U.calendarTitle3)O(N,"src",D.calendarTitle3)},k9)},l9=(C,T)=>{C||K||Z(U.calendarConfig,"mainText")?T(Y(X(D.calendarConfig).mainText)):T()},m9=(C,T)=>{C?T("今日已开售"):T()},o9=(C,T)=>{C||K||Z(U.buyDate,"month")?T(Y(X(D.buyDate).month)):T()},n9=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-month-text");if(C||K||!!Z(U.calendarConfig,"innerTextColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).innerTextColor))},o9)},p9=(C,T)=>{C?T("月"):T()},r9=(C,T)=>{C||K||Z(U.buyDate,"day")?T(Y(X(D.buyDate).day)):T()},q9=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-day-text");if(C||K||!!Z(U.calendarConfig,"innerTextColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).innerTextColor))},r9)},s9=(C,T)=>{C?T("日火车票"):T()},b9=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-title-box")},c9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-lunbo");if(C||K||!!Z(U.calendarConfig,"lunboColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).lunboColor))},l9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-text1");if(C||K||!!Z(U.calendarConfig,"textColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).textColor))},m9);E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-month-box");if(C||K||!!Z(U.calendarConfig,"monthBoxColor")||undefined)R.y(N,"background: "+Y(X(D.calendarConfig).monthBoxColor))},n9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-month");if(C||K||!!Z(U.calendarConfig,"textColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).textColor))},p9);E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-day-box");if(C||K||!!Z(U.calendarConfig,"dayBoxColor")||undefined)R.y(N,"background: "+Y(X(D.calendarConfig).dayBoxColor))},q9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-text2");if(C||K||!!Z(U.calendarConfig,"textColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).textColor))},s9)},v9=(C)=>{},w9,y9=(C)=>{},x9=(C,T,E)=>{if(w9===1){E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title2");if(C||K||U.calendarTitle2)O(N,"src",D.calendarTitle2);if(C)O(N,"mode","heightFix")},y9)}},z9=(C)=>{},u9=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title1");if(C||K||U.calendarTitle1)O(N,"src",D.calendarTitle1);if(C)O(N,"mode","heightFix")},v9);w9=D.calendarTitle2?1:0;B(w9,x9);E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-title3");if(C||K||U.calendarTitle3)O(N,"src",D.calendarTitle3)},z9)},AA=(C,T)=>{C||K||!!(Z(U.buyDate,"month")||Z(U.buyDate,"day"))||undefined?T(Y("今日开售"+Y(X(D.buyDate).month)+"月"+Y(X(D.buyDate).day)+"日火车票")):T()},BA=(C,T)=>{C||K||Z(U.calendarConfig,"bottomText")?T(Y(X(D.calendarConfig).bottomText)):T()},t9=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-title-box")},u9);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-lunbo");if(C||K||!!Z(U.calendarConfig,"lunboColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).lunboColor))},AA);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-text1");if(C||K||!!Z(U.calendarConfig,"textColor")||undefined)R.y(N,"color: "+Y(X(D.calendarConfig).textColor))},BA)},a9=(C,T,E)=>{if(Z9===1){E("view",{},(N,C)=>{},b9)}else{E("view",{},(N,C)=>{},t9)}},DA,FA=(C)=>{},EA=(C,T,E)=>{if(DA===1){E("image",{},(N,C)=>{if(C)L(N,"skyline-sell-tag skyline-sell-btn-tag");if(C||K||Z(U.calendarConfig,"sellTag"))O(N,"src",X(D.calendarConfig).sellTag);if(C)O(N,"mode","heightFix")},FA)}},GA=(C,T)=>{var $A=D.sellFlag;C||K||!!U.sellFlag||($A?Z(U.calendarConfig,"afterBtn"):Z(U.calendarConfig,"beforeBtn"))?T(Y($A?X(D.calendarConfig).afterBtn:X(D.calendarConfig).beforeBtn)):T()},CA=(C,T,E,B)=>{DA=!!X(D.calendarConfig).sellTag&&D.showHolidayTag?1:0;B(DA,EA);E("text",{},(N,C)=>{if(C)L(N,"skyline-calendar-btn-text");if(C||K||!!Z(U.calendarConfig,"btnTextColor")||undefined)R.y(N,"color:"+Y(X(D.calendarConfig).btnTextColor))},GA)},V9=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-icon");if(C||K||Z(U.calendarConfig,"calendarIcon"))O(N,"src",X(D.calendarConfig).calendarIcon)},W9);E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-line");if(C||K||Z(U.calendarConfig,"calendarLine"))O(N,"src",X(D.calendarConfig).calendarLine)},X9);E("image",{},(N,C)=>{if(C)L(N,"skyline-calendar-bg");if(C||K||Z(U.calendarConfig,"calendarBg"))O(N,"src",X(D.calendarConfig).calendarBg)},Y9);Z9=!D.sellFlag?1:0;B(Z9,a9);E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-btn");if(C||K||!!Z(U.calendarConfig,"calendarBtnBg")||undefined)R.y(N,"background: "+Y(X(D.calendarConfig).calendarBtnBg));if(C)R.v(N,"tap","onClickCalendarBtn",!1,!1,!1,!1)},CA)},U9=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"skyline-calendar-container")},V9)},T9=(C,T,E)=>{if(S9===1){E("view",{},(N,C)=>{if(C)L(N,"calendar")},U9)}},R9=(C,T,E,B)=>{S9=X(D.calendarConfig).open?1:0;B(S9,T9)},Q9=(C,T,E)=>{if(P9===1){E("swiper-item",{},(N,C)=>{},R9)}},HA,LA=(C)=>{},KA=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"jiasu-adimg");if(C||K||!!Z(U.themeConfig,"bannerImg")||undefined)O(N,"src",X(D.themeConfig).bannerImg||"");if(C)O(N,"bindtap","adClick");if(C||K||Z(U.themeConfig,"bannerUrl"))R.d(N,"url",X(D.themeConfig).bannerUrl);if(C)R.d(N,"ubtKey","c_train_wx_robsharenew_ad")},LA)},JA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-ad")},KA)},IA=(C,T,E)=>{if(HA===1){E("swiper-item",{},(N,C)=>{},JA)}},MA,RA=(C)=>{},UA=(C)=>{},VA=(C,T)=>{C||K||Z(U.shipinhaoBannerConfig,"awardCount")?T(Y(X(D.shipinhaoBannerConfig).awardCount)):T()},WA=(C)=>{},TA=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"shipinhao-banner-title-1");if(C||K||Z(U.shipinhaoBannerConfig,"title_1"))O(N,"src",X(D.shipinhaoBannerConfig).title_1)},UA);E("view",{},(N,C)=>{if(C)L(N,"shipinhao-award-count")},VA);E("image",{},(N,C)=>{if(C)L(N,"shipinhao-banner-title-2");if(C||K||Z(U.shipinhaoBannerConfig,"title_2"))O(N,"src",X(D.shipinhaoBannerConfig).title_2)},WA)},XA=(C,T)=>{C||K||Z(U.shipinhaoBannerConfig,"bottomDesc")?T(Y(X(D.shipinhaoBannerConfig).bottomDesc)):T()},SA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-title")},TA);E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-bottom-desc")},XA)},ZA=(C,T)=>{C||K||Z(U.shipinhaoBannerConfig,"btnText")?T(Y(X(D.shipinhaoBannerConfig).btnText)):T()},YA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-btn");if(C)R.v(N,"tap","goIndexToGetShipinhaoAward",!1,!1,!1,!1)},ZA)},QA=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"shipinhao-banner-bg");if(C||K||Z(U.shipinhaoBannerConfig,"backgroundImg"))O(N,"src",X(D.shipinhaoBannerConfig).backgroundImg)},RA);E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-content-left")},SA);E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-content-right")},YA)},PA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-content")},QA)},OA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"shipinhao-banner-container")},PA)},NA=(C,T,E)=>{if(MA===1){E("swiper-item",{},(N,C)=>{},OA)}},O9=(C,T,E,B)=>{P9=X(D.calendarConfig).open?1:0;B(P9,Q9);HA=D.isInActivityTime&&D.themeConfig&&X(D.themeConfig).open&&X(D.themeConfig).bannerImg?1:0;B(HA,IA);MA=X(D.shipinhaoBannerConfig).open&&D.sceneType==="F"?1:0;B(MA,NA)},N9=(C,T,E)=>{if(M9===1){E("swiper",{},(N,C)=>{if(C)R.y(N,"margin: 24rpx auto 0;width: 686rpx;height: 174rpx;box-shadow: 0 4rpx 32rpx rgba(6,34,130,.12);border-radius: 6px;overflow:hidden;");if(C)O(N,"autoplay",true);if(C)O(N,"circular",true);if(C||K||undefined)O(N,"interval",3000);if(C||K||undefined)O(N,"duration",500)},O9)}},aA,fA=(C,gA,hA,iA,jA,kA,T,E)=>{var mA=(C)=>{},nA,qA=(C)=>{},rA=(C,T)=>{C||K||Z(iA,"tag")?T(Y(X(gA).tag)):T()},pA=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"frag");if(C)O(N,"src","https://images3.c-ctrip.com/train/2023-3/app-jiaocha/8.66/cjmdyh/img_jiao.png")},qA);E("view",{},(N,C)=>{if(C)L(N,"tit")},rA)},oA=(C,T,E)=>{if(nA===1){E("view",{},(N,C)=>{if(C)L(N,"toolbar-tag")},pA)}},sA,uA=(C)=>{},tA=(C,T,E)=>{if(sA===1){E("view",{},(N,C)=>{if(C)L(N,"point")},uA)}},vA=(C,T)=>{C||K||Z(iA,"name")?T(Y(X(gA).name)):T()},lA=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"toolbar-img");if(C||K||!!Z(iA,"icon")||undefined)O(N,"src",X(gA).icon||"")},mA);nA=X(gA).tag?1:0;B(nA,oA);sA=X(gA).point?1:0;B(sA,tA);E("view",{},(N,C)=>{if(C)L(N,"toolbar-name")},vA)};E("view",{},(N,C)=>{if(C)L(N,"toolbar-item");if(C)O(N,"bindtap","onClickTools");if(C||K||jA)R.d(N,"index",hA)},lA)},eA=(C,T,E,B,F)=>{F(X(D.toolbarAfterAssist).toolsConfig||[],null,U?!!(Z(U.toolbarAfterAssist,"toolsConfig")||Q.a([]))||undefined:undefined,null,fA)},dA=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(X(D.toolbarAfterAssist).toolsConfig).length>=5;if(C||K||!!(Z(Z(U.toolbarAfterAssist,"toolsConfig"),"length")||($A?undefined:undefined))||undefined)L(N,"toolbar-item-list "+Y($A?"":"toolbar-item-list-flex"))},eA)},cA=(C,T,E)=>{E("scroll-view",{},(N,C)=>{if(C)L(N,"toolbar-list");if(C)R.y(N,"height:112rpx");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false)},dA)},bA=(C,T,E)=>{if(aA===1){E("view",{},(N,C)=>{if(C)L(N,"toolbar-after-assist")},cA)}},gA,kA=(C,T)=>{C?T("邀请好友奖励福利"):T()},mA=(C)=>{},lA=(C,T,E)=>{C?T("查看规则"):T();E("text",{},(N,C)=>{if(C)L(N,"ifont-arr")},mA)},jA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},kA);E("view",{},(N,C)=>{if(C)L(N,"detail-btn");if(C)O(N,"bindtap","onClickReshareRuleBtn")},lA)},oA=(C,pA,qA,rA,sA,tA,T,E)=>{var wA,yA=(C,T)=>{C||K||!!Z(rA,"Tag")||undefined?T(Y("\n                            "+Y(X(pA).Tag)+"\n                        ")):T()},xA=(C,T,E)=>{if(wA===1){E("view",{},(N,C)=>{if(C)L(N,"ticket-tips")},yA)}},AB=(C,T)=>{C||K||Z(rA,"Price")?T(Y(X(pA).Price)):T()},BB=(C,T)=>{C||K||Z(rA,"Unit")?T(Y(X(pA).Unit)):T()},zA=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"num")},AB);E("text",{},(N,C)=>{},BB)},CB=(C,T)=>{C||K||!!Z(rA,"Title")||undefined?T(Y("\n                            "+Y(X(pA).Title)+"\n                        ")):T()},vA=(C,T,E,B)=>{wA=X(pA).Tag?1:0;B(wA,xA);E("view",{},(N,C)=>{if(C)L(N,"ticket-price")},zA);E("view",{},(N,C)=>{if(C)L(N,"ticket-name")},CB)},DB,FB=(C)=>{},EB=(C,T,E)=>{if(DB===1){E("view",{},(N,C)=>{if(C)L(N,"ticket-stamp")},FB)}},uA=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"ticket-detail")},vA);DB=X(pA).Status===2?1:0;B(DB,EB)};E("view",{},(N,C)=>{var $A=X(pA).Status===2;if(C||K||!!(Z(rA,"Status")||($A?undefined:undefined))||undefined)L(N,"ticket-box "+Y($A?"gray":""))},uA)},nA=(C,T,E,B,F)=>{F(X(D.reshareInfo).RewardList||[],null,U?!!(Z(U.reshareInfo,"RewardList")||Q.a([]))||undefined:undefined,null,oA)},sA=(C)=>{},tA=(C)=>{},rA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-stick orange");if(C||K||!!Z(U.reshareInfo,"progressPercent")||undefined)R.y(N,"width:"+Y(X(D.reshareInfo).progressPercent)+"%")},sA);E("view",{},(N,C)=>{if(C)L(N,"progress-stick");if(C||K||!!Z(U.reshareInfo,"progressPercent")||undefined)R.y(N,"width:calc(100% - "+Y(X(D.reshareInfo).progressPercent)+"%)")},tA)},uA=(C,vA,wA,xA,yA,zA,T,E)=>{var DB=(C)=>{},CB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-target-dot")},DB)},BB=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(vA).Status===1;if(C||K||!!(Z(xA,"Status")||($A?undefined:undefined))||undefined)L(N,"progress-target-dot-back "+Y($A?"":"orange"))},CB)},EB=(C,T)=>{C||K||!!Z(xA,"ReceiveRewardFriendCount")||undefined?T(Y("`\n                            邀请"+Y(X(vA).ReceiveRewardFriendCount)+"人\n                        ")):T()},AB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-target-dot-wrapper")},BB);E("view",{},(N,C)=>{if(C)L(N,"progress-target-desc")},EB)};E("view",{},(N,C)=>{if(C)L(N,"progress-target-box")},AB)},qA=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-stick-container")},rA);F(X(D.reshareInfo).RewardList||[],null,U?!!(Z(U.reshareInfo,"RewardList")||Q.a([]))||undefined:undefined,null,uA)},pA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"progress-target")},qA)},iA=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"title-bar")},jA);E("view",{},(N,C)=>{if(C)L(N,"ticket-box-container")},nA);E("view",{},(N,C)=>{if(C)L(N,"invite-progress")},pA)},hA=(C,T,E)=>{if(gA===1){E("view",{},(N,C)=>{if(C)L(N,"activity-box wx-reshare")},iA)}},vA,yA,AB=(C)=>{},zA=(C,T,E)=>{if(yA===1){E("taskList",{},(N,C)=>{if(C||K||undefined)O(N,"useSkyline",true);if(C||K||U.orderData)O(N,"orderData",D.orderData);if(C||K||U.moreAssistTaskChannel)O(N,"channelCodeStr",D.moreAssistTaskChannel);if(C||K||U.moreAssistTaskTempid)O(N,"tempid",D.moreAssistTaskTempid);if(C||K||U.moreAssistTaskCompid)O(N,"compid",D.moreAssistTaskCompid);if(C)R.v(N,"getTaskList","getMoreAssistTaskList",!1,!1,!1,!1);if(C)R.v(N,"userAcceptPrize","userAcceptMoreAssistTaskPrize",!1,!1,!1,!1)},AB)}},xA=(C,T,E,B)=>{yA=D.moreAssistTaskChannel?1:0;B(yA,zA)},wA=(C,T,E)=>{if(vA===1){E("view",{},(N,C)=>{if(C)L(N,"assist-task-container assist-task-container-connct")},xA)}},DB=(C)=>{},EB=(C,T)=>{C?T("任务说明"):T()},HB=(C,T)=>{C||K||U.ruleDesc?T(Y(D.ruleDesc),(N)=>{A["ruleDesc"][0]=(D,E,T)=>{T(N,Y(D.ruleDesc))}}):T()},GB=(C,T,E)=>{E("text",{},(N,C)=>{},HB)},FB=(C,T,E)=>{E("view",{},(N,C)=>{},GB)},CB=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"train_rule__close");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.55/zengzhang/zhuli/close-btn2.png");if(C)R.v(N,"tap","handleCloseRule",!1,!1,!1,!1)},DB);E("view",{},(N,C)=>{if(C)L(N,"train_rule__title")},EB);E("view",{},(N,C)=>{if(C)L(N,"train_rule__tips")},FB)},BB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"train_rule")},CB)},IB,NB=(C,T)=>{C||K||!!Z(U.newCustomerRightInfo,"OriginPrice")||undefined?T(Y("￥"+Y(X(D.newCustomerRightInfo).OriginPrice)+"权益大礼包待领取")):T()},OB=(C,T)=>{C?T("新客专享三大购票特权"):T()},MB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},NB);E("view",{},(N,C)=>{if(C)L(N,"txt")},OB)},PB,RB=(C,T)=>{C?T("限时免费领取"):T()},SB=(C,T)=>{C?T("限时免费领取"):T()},QB=(C,T,E)=>{if(PB===1){E("button",{},(N,C)=>{if(C)L(N,"btn-get");if(C)O(N,"bindtap","loginAndReceiveRights");if(C)R.d(N,"fixed","1");var $A=X(D.couponListWillCashBack).length&&D.newCustomerRightInfo;var $B=!D.newCustomerRightInfo;if(C||K||!!(Z(U.couponListWillCashBack,"length")||U.newCustomerRightInfo)||($A?undefined:!!U.newCustomerRightInfo||($B?undefined:undefined)))R.d(N,"ubtKey",$A?"train_grab_hpnebiecashbtn":$B?"train_grab_hpcashbtn":"train_grab_hpnewbiebtn")},RB)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-get");if(C)O(N,"bindtap","onClickGoToBuyTicket");if(C)R.d(N,"fixed","1");var $A=X(D.couponListWillCashBack).length&&D.newCustomerRightInfo;var $B=!D.newCustomerRightInfo;if(C||K||!!(Z(U.couponListWillCashBack,"length")||U.newCustomerRightInfo)||($A?undefined:!!U.newCustomerRightInfo||($B?undefined:undefined)))R.d(N,"ubtKey",$A?"train_grab_hpnebiecashbtn":$B?"train_grab_hpcashbtn":"train_grab_hpnewbiebtn")},SB)}},LB=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"cont-wrap")},MB);PB=!D.isLogin?1:0;B(PB,QB)},WB=(C,XB,YB,ZB,aB,bB,T,E)=>{var dB=(C)=>{},fB=(C,T)=>{C||K||Z(ZB,"Name")?T(Y(X(XB).Name)):T()},gB=(C,T)=>{C||K||Z(ZB,"Desc")?T(Y(X(XB).Desc)):T()},eB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"name")},fB);E("view",{},(N,C)=>{if(C)L(N,"desc")},gB)},cB=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"icon");if(C||K||!!Z(ZB,"IconUrl")||undefined)O(N,"src",X(XB).IconUrl||"");if(C)O(N,"mode","widthFix")},dB);E("view",{},(N,C)=>{if(C)L(N,"txt-wrap")},eB)};E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"bindtap","toDetailPage");if(C||K||Z(ZB,"JumpUrl"))R.d(N,"url",X(XB).JumpUrl)},cB)},VB=(C,T,E,B,F)=>{F(X(D.newCustomerRightInfo).RightList||[],null,U?!!(Z(U.newCustomerRightInfo,"RightList")||Q.a([]))||undefined:undefined,null,WB)},UB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item-wrap")},VB)},TB=(C,T,E)=>{E("view",{},(N,C)=>{var $A=X(X(D.newCustomerRightInfo).RightList).length===3;if(C||K||!!Z(Z(U.newCustomerRightInfo,"RightList"),"length")||($A?undefined:undefined))L(N,$A?"newcustomer newcustomer-wrap3":"newcustomer")},UB)},KB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"gifts-temp-hd")},LB);E("scroll-view",{},(N,C)=>{if(C)L(N,"gifts-temp-bd");if(C)O(N,"type","list");if(C)O(N,"scroll-x",true);if(C||K||undefined)O(N,"show-scrollbar",false);if(C||K||undefined)O(N,"clip",true)},TB)},JB=(C,T,E)=>{if(IB===1){E("view",{},(N,C)=>{if(C)L(N,"gifts-temp")},KB)}},XB,ZB=(C)=>{},cB=(C,T)=>{C||K||Z(U.robCalendar,"subTitle")?T(Y(X(D.robCalendar).subTitle)):T()},eB=(C)=>{},dB=(C,T,E)=>{C||K||Z(U.robCalendar,"buttonName")?T(Y(X(D.robCalendar).buttonName)):T();E("view",{},(N,C)=>{if(C)L(N,"ifont-arr")},eB)},bB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},cB);E("view",{},(N,C)=>{if(C)L(N,"sub")},dB)},hB=(C)=>{},kB=(C,T)=>{C||K||Z(U.robCalendar,"month")?T(Y(X(D.robCalendar).month)):T()},lB=(C,T)=>{C||K||Z(U.robCalendar,"day")?T(Y(X(D.robCalendar).day)):T()},jB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"m")},kB);C?T("\n                        月\n                        "):T();E("view",{},(N,C)=>{if(C)L(N,"m")},lB);C?T("\n                        日\n                    "):T()},iB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"date")},jB)},gB=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img");if(C||K||!!Z(U.robCalendar,"leftImg1")||undefined)O(N,"src",X(D.robCalendar).leftImg1||"");if(C)O(N,"mode","heightFix")},hB);E("view",{},(N,C)=>{if(C)L(N,"cont-box")},iB)},nB=(C)=>{},pB,sB=(C,T)=>{var $A=0;C||K||Z(Z(U.robCalendar,"descList"),$A)?T(Y(X(X(D.robCalendar).descList)[$A])):T()},tB=(C,T)=>{var $A=1;C||K||Z(Z(U.robCalendar,"descList"),$A)?T(Y(X(X(D.robCalendar).descList)[$A])):T()},rB=(C,T,E)=>{E("text",{},(N,C)=>{var $A=D.calendarDescTrigger;if(C||K||!!(U.calendarDescTrigger||($A?undefined:undefined))||undefined)L(N,"calendar-desc "+Y($A?"show":"fade"))},sB);E("text",{},(N,C)=>{var $A=D.calendarDescTrigger;if(C||K||!!(U.calendarDescTrigger||($A?undefined:undefined))||undefined)L(N,"calendar-desc "+Y($A?"fade":"show"))},tB)},uB=(C,T)=>{C||K||!!Z(U.robCalendar,"activityCenterDesc")||undefined?T(Y("\n                        "+Y(X(D.robCalendar).activityCenterDesc)+"\n                    ")):T()},qB=(C,T,E)=>{if(pB===1){E("view",{},(N,C)=>{if(C)L(N,"txt")},rB)}else{E("view",{},(N,C)=>{if(C)L(N,"txt")},uB)}},oB=(C,T,E,B)=>{pB=X(D.robCalendar).showDescList?1:0;B(pB,qB)},mB=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"img2");if(C||K||!!Z(U.robCalendar,"rightImg1")||undefined)O(N,"src",X(D.robCalendar).rightImg1||"");if(C)O(N,"mode","heightFix")},nB);E("view",{},(N,C)=>{if(C)L(N,"cont-box")},oB)},fB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"cont")},gB);E("view",{},(N,C)=>{if(C)L(N,"cont");if(C)R.d(N,"anchor","activityCenter")},mB)},aB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"hd")},bB);E("view",{},(N,C)=>{if(C)L(N,"bd")},fB)},YB=(C,T,E)=>{if(XB===1){E("view",{},(N,C)=>{if(C)L(N,"calendar");if(C)R.v(N,"tap","goCalendarPage",!1,!1,!1,!1)},ZB)}else if(XB===2){E("view",{},(N,C)=>{if(C)L(N,"calendar-new");if(C)R.v(N,"tap","goCalendarPage",!1,!1,!1,!1)},aB)}},vB,zB=(C,T)=>{C||K||Z(U.reduceCoupon,"Tag")?T(Y(X(D.reduceCoupon).Tag)):T()},yB=(C,T,E)=>{C||K||!!Z(U.reduceCoupon,"Title")||undefined?T(Y("\n            "+Y(X(D.reduceCoupon).Title)+"\n            ")):T();E("view",{},(N,C)=>{if(C)L(N,"sub")},zB)},CC=(C)=>{},EC=(C,T)=>{C||K||Z(U.reduceCoupon,"SubTitle")?T(Y(X(D.reduceCoupon).SubTitle)):T()},GC=(C,T)=>{C||K||Z(U.reduceCoupon,"SalePrice")?T(Y(X(D.reduceCoupon).SalePrice)):T()},HC=(C,T)=>{C||K||!!Z(U.reduceCoupon,"DeletePrice")||undefined?T(Y("￥"+Y(X(D.reduceCoupon).DeletePrice))):T()},FC=(C,T,E)=>{C?T("￥"):T();E("view",{},(N,C)=>{if(C)L(N,"b")},GC);E("text",{},(N,C)=>{},HC)},DC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"sub")},EC);E("view",{},(N,C)=>{if(C)L(N,"price")},FC)},BC=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||!!Z(U.reduceCoupon,"IconUrl")||undefined)O(N,"src",X(D.reduceCoupon).IconUrl||"https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/wechat_qpzlyhxklc/ic_taocan_hb.png")},CC);E("view",{},(N,C)=>{if(C)L(N,"text")},DC)},JC=(C,T)=>{C||K||Z(U.reduceCoupon,"Remark")?T(Y(X(D.reduceCoupon).Remark)):T()},KC=(C,T)=>{C||K||Z(U.reduceCoupon,"ButtonName")?T(Y(X(D.reduceCoupon).ButtonName)):T()},IC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tag")},JC);E("button",{},(N,C)=>{if(C)R.v(N,"tap","toReduceCouponPage",!1,!1,!1,!1)},KC)},AC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"desc")},BC);E("view",{},(N,C)=>{if(C)L(N,"btn")},IC)},xB=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},yB);E("view",{},(N,C)=>{if(C)L(N,"cont")},AC)},wB=(C,T,E)=>{if(vB===1){E("view",{},(N,C)=>{if(C)L(N,"reduce-coupon")},xB)}},LC,OC=(C,T)=>{C?T("好友助力榜"):T()},QC=(C,RC,SC,TC,UC,VC,T,E)=>{var XC=(C)=>{},WC=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"src","https://dimg04.c-ctrip.com/images/Z80o180000013ulo9C34A.jpg")},XC)};E("view",{},(N,C)=>{if(C)L(N,"item")},WC)},PC=(C,T,E,B,F)=>{F(D.friendList||[],null,U?!!(U.friendList||Q.a([]))||undefined:undefined,null,QC)},NC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},OC);E("view",{},(N,C)=>{if(C)L(N,"jiaus-friend-bd")},PC)},MC=(C,T,E)=>{if(LC===1){E("view",{},(N,C)=>{if(C)L(N,"jiaus-friend");if(C)R.i(N,"friendList")},NC)}},RC,UC=(C,T)=>{C?T("好友助力榜"):T()},WC=(C,XC,YC,ZC,aC,bC,T,E)=>{var dC=(C)=>{},cC=(C,T,E)=>{E("image",{},(N,C)=>{if(C)O(N,"src","https://dimg04.c-ctrip.com/images/Z80o180000013ulo9C34A.jpg")},dC)};E("view",{},(N,C)=>{if(C)L(N,"item")},cC)},VC=(C,T,E,B,F)=>{F(D.assistedFriendsList||[],null,U?!!(U.assistedFriendsList||Q.a([]))||undefined:undefined,null,WC)},TC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},UC);E("view",{},(N,C)=>{if(C)L(N,"jiaus-friend-bd")},VC)},SC=(C,T,E)=>{if(RC===1){E("view",{},(N,C)=>{if(C)L(N,"jiaus-friend");if(C)R.i(N,"friendList")},TC)}},XC,aC=(C,T)=>{C?T("好友助力榜"):T()},cC,eC=(C,fC,gC,hC,iC,jC,T,E)=>{var lC=(C,T)=>{C||K||!!iC||undefined?T(Y(gC+1)):T()},mC,pC=(C)=>{},qC=(C)=>{},oC=(C,T,E)=>{E("icon",{},(N,C)=>{if(C)L(N,"icon-crown")},pC);E("image",{},(N,C)=>{var $A=fC;if(C||K||!!hC||($A?!!Z(hC,"PassagePhotoUrl")||undefined:undefined))O(N,"src",$A?X(fC).PassagePhotoUrl||"https://images3.c-ctrip.com/train/wechat/2018zhuli/img-avatar.png":"")},qC)},sC=(C)=>{},rC=(C,T,E)=>{E("image",{},(N,C)=>{var $A=fC;if(C||K||!!hC||($A?!!Z(hC,"PassagePhotoUrl")||undefined:undefined))O(N,"src",$A?X(fC).PassagePhotoUrl||"https://images3.c-ctrip.com/train/wechat/2018zhuli/img-avatar.png":"")},sC)},nC=(C,T,E)=>{if(mC===1){E("view",{},(N,C)=>{if(C||K||!!iC||undefined)L(N,"avatar num"+Y(gC+1))},oC)}else{E("view",{},(N,C)=>{if(C)L(N,"avatar")},rC)}},uC=(C,T)=>{C||K||!!(Z(hC,"NickName")||Z(hC,"PassageName"))||undefined?T(Y(X(fC).NickName||X(fC).PassageName||"携程用户")):T()},vC=(C,T)=>{C||K||Z(hC,"PassageTag")?T(Y(X(fC).PassageTag)):T()},tC=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"name")},uC);E("view",{},(N,C)=>{if(C)L(N,"supmeb")},vC)},xC=(C,T)=>{C||K||Z(hC,"FlowPacket")?T(Y(X(fC).FlowPacket)):T()},wC=(C,T,E)=>{E("text",{},(N,C)=>{},xC);C?T("份"):T()},kC=(C,T,E,B)=>{E("view",{},(N,C)=>{var $A=gC<3;if(C||K||!!(iC||($A?undefined:undefined))||undefined)L(N,"num "+Y($A?"tgold":""))},lC);mC=gC<3?1:0;B(mC,nC);E("view",{},(N,C)=>{if(C)L(N,"cont")},tC);E("view",{},(N,C)=>{var $A=X(fC).PassageTag==="超级会员";if(C||K||!!(Z(hC,"PassageTag")||($A?undefined:undefined))||undefined)L(N,"achieve "+Y($A?"tgold":""))},wC)};E("view",{},(N,C)=>{if(C)L(N,"item")},kC)},dC=(C,T,E,B,F)=>{if(cC===1){F(D.friendList||[],"index",U?!!(U.friendList||Q.a([]))||undefined:undefined,null,eC)}},fC,hC=(C,iC,jC,kC,lC,mC,T,E)=>{var oC=(C,T)=>{C||K||!!lC||undefined?T(Y(jC+1)):T()},pC,sC=(C)=>{},tC=(C)=>{},rC=(C,T,E)=>{E("icon",{},(N,C)=>{if(C)L(N,"icon-crown")},sC);E("image",{},(N,C)=>{var $A=iC;if(C||K||!!kC||($A?!!Z(kC,"photoUrl")||undefined:undefined))O(N,"src",$A?X(iC).photoUrl||"https://images3.c-ctrip.com/train/wechat/2018zhuli/img-avatar.png":"")},tC)},vC=(C)=>{},uC=(C,T,E)=>{E("image",{},(N,C)=>{var $A=iC;if(C||K||!!kC||($A?!!Z(kC,"photoUrl")||undefined:undefined))O(N,"src",$A?X(iC).photoUrl||"https://images3.c-ctrip.com/train/wechat/2018zhuli/img-avatar.png":"")},vC)},qC=(C,T,E)=>{if(pC===1){E("view",{},(N,C)=>{if(C||K||!!lC||undefined)L(N,"avatar num"+Y(jC+1))},rC)}else{E("view",{},(N,C)=>{if(C)L(N,"avatar")},uC)}},xC=(C,T)=>{C||K||!!(Z(kC,"NickName")||Z(kC,"PassageName"))||undefined?T(Y(X(iC).NickName||X(iC).PassageName||"携程用户")):T()},yC,AD=(C,T)=>{C||K||Z(kC,"Tag")?T(Y(X(iC).Tag)):T()},zC=(C,T,E)=>{if(yC===1){E("view",{},(N,C)=>{if(C)L(N,"supmeb")},AD)}},wC=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"name")},xC);yC=X(iC).Tag?1:0;B(yC,zC)},BD,ED=(C,T)=>{C||K||Z(kC,"assistedNum")?T(Y(X(iC).assistedNum)):T()},DD=(C,T,E)=>{E("text",{},(N,C)=>{},ED);C?T("\n                        个\n                    "):T()},CD=(C,T,E)=>{if(BD===1){E("view",{},(N,C)=>{if(C)L(N,"achieve")},DD)}},nC=(C,T,E,B)=>{E("view",{},(N,C)=>{var $A=jC<3;if(C||K||!!(lC||($A?undefined:undefined))||undefined)L(N,"num "+Y($A?"tgold":""))},oC);pC=jC<3?1:0;B(pC,qC);E("view",{},(N,C)=>{if(C)L(N,"cont")},wC);BD=X(iC).assistedNum?1:0;B(BD,CD)};E("view",{},(N,C)=>{if(C)L(N,"item")},nC)},gC=(C,T,E,B,F)=>{if(fC===1){F(D.assistedFriendsList||[],"index",U?!!(U.assistedFriendsList||Q.a([]))||undefined:undefined,null,hC)}},bC=(C,T,E,B)=>{cC=!D.newFeatureFlag?1:0;B(cC,dC);fC=D.newFeatureFlag?1:0;B(fC,gC)},iC=(C)=>{},ZC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},aC);E("view",{},(N,C)=>{if(C)L(N,"pop-friend-bd")},bC);E("icon",{},(N,C)=>{if(C)L(N,"icon-closed");if(C)O(N,"bindtap","hideAllFriendList")},iC)},YC=(C,T,E)=>{if(XC===1){E("view",{},(N,C)=>{if(C)L(N,"pop-full pop-friend-box")},ZC)}},jC,lC,mC=(C,T,E,B,F,S,J)=>{var $A=I(lC);if(lC&&$A)$A(R,C,{studentCardInfo:D.studentCardInfo,from:"robshare"},K||(U?{studentCardInfo:U.studentCardInfo}:Object.create(null))).C(C,T,E,B,F,S,J)},kC=(C,T,E,B,F,S,J)=>{if(jC===1){lC="student-card";B(lC,mC)}},nC,qC=(C)=>{},tC=(C,T)=>{var $A=0;C||K||!!Z(Z(U.couponItemListCashBack,$A),"Price")||undefined?T(Y("您有"+Y(X(X(D.couponItemListCashBack)[$A]).Price)+"元现金")):T()},sC=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"price")},tC);C?T("待领取"):T()},uC=(C,T)=>{C?T("出行成功后自动到账携程钱包"):T()},rC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},sC);E("view",{},(N,C)=>{if(C)L(N,"txt")},uC)},vC=(C,T)=>{C?T("购票并提现"):T()},pC=(C,T,E)=>{E("icon",{},(N,C)=>{if(C)L(N,"icon-cashback")},qC);E("view",{},(N,C)=>{if(C)L(N,"cont")},rC);E("button",{},(N,C)=>{if(C)L(N,"btn-cashback");if(C)O(N,"bindtap","toHomePage");if(C)R.d(N,"ubtKey","train_grab_hpcashusebtn")},vC)},oC=(C,T,E)=>{if(nC===1){E("view",{},(N,C)=>{if(C)L(N,"cashback-coupon")},pC)}},wC,AD=(C)=>{},zC=(C,T,E)=>{E("swiper-banner",{},(N,C)=>{if(C)O(N,"Width","690");if(C)O(N,"Height","181");if(C)O(N,"Radius","6");if(C||K||U.bannerItemList)O(N,"bannerItemList",D.bannerItemList);if(C||K||U.arrivedCitys)O(N,"arrivedCity",D.arrivedCitys);if(C||K||U.arrivedStations)O(N,"arrivedStation",D.arrivedStations);if(C)O(N,"clickUbtKey","208068");if(C)O(N,"exposureUbtKey","208067");if(C)O(N,"pageId","10320655842")},AD)},yC=(C,T,E)=>{E("view",{},(N,C)=>{if(C)R.y(N,"margin:0 30rpx 24rpx")},zC)},xC=(C,T,E)=>{if(wC===1){E("view",{},(N,C)=>{if(C)R.y(N,"margin-top: 24rpx")},yC)}},BD,ED=(C,T)=>{C?T("在微信订旅行，用携程小程序就够了"):T()},GD=(C,HD,ID,JD,KD,LD,T,E)=>{var ND=(C)=>{},OD=(C,T)=>{C||K||Z(JD,"buName")?T(Y(X(HD).buName)):T()},PD,RD=(C,T)=>{C||K||Z(JD,"tagDesc")?T(Y(X(HD).tagDesc)):T()},QD=(C,T,E)=>{if(PD===1){E("view",{},(N,C)=>{if(C)L(N,"tag")},RD)}},MD=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C||K||!!Z(JD,"icon")||undefined)O(N,"src",X(HD).icon||"")},ND);E("view",{},(N,C)=>{if(C)L(N,"txt")},OD);PD=X(HD).tagDesc?1:0;B(PD,QD)};E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"catchtap","goBu");if(C||K||Z(JD,"url"))R.d(N,"url",X(HD).url);if(C||K||!!Z(JD,"buName")||undefined)R.d(N,"ubtKey","c_train_wx_robshare_bulist_"+Y(X(HD).buName));if(C||K||Z(JD,"buName"))R.d(N,"buName",X(HD).buName)},MD)},FD=(C,T,E,B,F)=>{F(D.buList||[],"index",U?!!(U.buList||Q.a([]))||undefined:undefined,null,GD)},DD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit");if(C)O(N,"bindtap","goCHome");if(C)R.d(N,"ubtKey","c_train_wx_robshare_bulist_home")},ED);E("view",{},(N,C)=>{if(C)L(N,"jiasu-gongge-bd")},FD)},CD=(C,T,E)=>{if(BD===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-gongge")},DD)}},HD,LD=(C,T)=>{C?T("我的优惠券"):T()},MD=(C,T)=>{C?T("立即使用"):T()},KD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"cont")},LD);E("button",{},(N,C)=>{if(C)L(N,"btn-used");if(C)O(N,"bindtap","goCHome")},MD)},OD=(C,PD,QD,RD,SD,TD,T,E)=>{var VD=(C,T)=>{C||K||Z(RD,"BuName")?T(Y(X(PD).BuName)):T()},XD=(C,T)=>{C||K||Z(RD,"Tittle")?T(Y(X(PD).Tittle)):T()},YD=(C,T)=>{C||K||Z(RD,"SubTittle")?T(Y(X(PD).SubTittle)):T()},WD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},XD);E("view",{},(N,C)=>{if(C)L(N,"txt")},YD)},aD=(C,T)=>{C||K||Z(RD,"Price")?T(Y(X(PD).Price)):T()},bD=(C,T)=>{C?T("去使用"):T()},ZD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},aD);E("button",{},(N,C)=>{if(C)L(N,"btn-used")},bD)},UD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tag")},VD);E("view",{},(N,C)=>{if(C)L(N,"cont")},WD);E("view",{},(N,C)=>{if(C)L(N,"rbox")},ZD)};E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"catchtap","goBu");if(C||K||Z(RD,"JumpUrl"))R.d(N,"url",X(PD).JumpUrl);if(C||K||!!Z(RD,"buName")||undefined)R.d(N,"ubtKey","c_train_wx_robshare_coupon_"+Y(X(PD).buName))},UD)},ND=(C,T,E,B,F)=>{F(D.couponListShow||[],null,U?!!(U.couponListShow||Q.a([]))||undefined:undefined,null,OD)},PD,SD=(C)=>{},RD=(C,T,E)=>{C?T("查看全部"):T();E("text",{},(N,C)=>{if(C)L(N,"ifont-arr")},SD)},QD=(C,T,E)=>{if(PD===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-more");if(C)O(N,"bindtap","showAllCoupon")},RD)}},JD=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-hd")},KD);E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-bd")},ND);PD=X(D.couponList).length>4&&X(D.couponList).length!==X(D.couponListShow).length?1:0;B(PD,QD)},ID=(C,T,E)=>{if(HD===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon");if(C)R.i(N,"jiasu-coupon")},JD)}},TD,WD=(C,T)=>{C?T("活动规则"):T()},XD=(C,YD,ZD,aD,bD,cD,T,E)=>{var dD=(C,T)=>{C||K||aD?T(Y(YD)):T()};E("view",{},(N,C)=>{if(C)L(N,"item")},dD)},VD=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},WD);F(D.ruleListSceneType||[],null,U?!!(U.ruleListSceneType||Q.a([]))||undefined:undefined,null,XD)},UD=(C,T,E)=>{if(TD===1){E("view",{},(N,C)=>{if(C)L(N,"rule-box")},VD)}},YD,bD=(C,T)=>{C?T("活动规则"):T()},cD=(C,dD,eD,fD,gD,hD,T,E)=>{var iD=(C,T)=>{C||K||fD?T(Y(dD)):T()};E("view",{},(N,C)=>{if(C)L(N,"item")},iD)},aD=(C,T,E,B,F)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},bD);F(D.newruleList||[],null,U?!!(U.newruleList||Q.a([]))||undefined:undefined,null,cD)},ZD=(C,T,E)=>{if(YD===1){E("view",{},(N,C)=>{if(C)L(N,"rule-box")},aD)}},dD,gD=(C)=>{},fD=(C,T,E)=>{E("image",{},(N,C)=>{if(C||K||!!U.bottomBannerImg||undefined)O(N,"src",D.bottomBannerImg||"");if(C)O(N,"mode","widthFix")},gD)},eD=(C,T,E)=>{if(dD===1){E("view",{},(N,C)=>{if(C)L(N,"banner-box");var $A=D.isAccelerating&&D.acceState==0&&D.calanderHandle;if(C||K||!!(U.isAccelerating||U.acceState||U.calanderHandle)||($A?undefined:undefined))R.y(N,$A?"padding-bottom: 160rpx":"");if(C)O(N,"bindtap","toBottomBanner")},fD)}},hD,jD=(C)=>{},iD=(C,T,E)=>{if(hD===1){E("view",{},(N,C)=>{if(C)L(N,"fixed-collect");if(C)O(N,"bindtap","showGuide");if(C)R.i(N,"c_train_wx_robshare_collect")},jD)}},kD,pD=(C)=>{},oD=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-gos");if(C||K||!!Z(U.activityConfig,"btnBg")||undefined)R.y(N,"background-image: url("+Y(X(D.activityConfig).btnBg)+")")},pD)},nD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-genadv");if(C||K||!!Z(U.activityConfig,"popBg")||undefined)R.y(N,"background-image: url("+Y(X(D.activityConfig).popBg)+")");if(C)O(N,"bindtap","activityBtnHandler");if(C||K||!!Z(U.activityConfig,"key")||undefined)R.d(N,"ubtKey","c_wx_train_robshare_activity_"+Y(X(D.activityConfig).key))},oD)},mD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box")},nD)},lD=(C,T,E)=>{if(kD===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid");if(C)O(N,"catchtap","hideBackdrop")},mD)}},qD,tD=(C,T)=>{C?T("帮TA找更多人助力"):T()},wD=(C)=>{},xD=(C,T)=>{C?T("分享到朋友圈"):T()},vD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"icon icon-circle")},wD);E("text",{},(N,C)=>{if(C)L(N,"")},xD)},AE=(C,T)=>{C?T("share"):T()},zD=(C,T,E)=>{E("button",{},(N,C)=>{if(C)L(N,"btn-share");if(C)O(N,"catchtap","saveAndShowPost");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)R.i(N,"c_train_wx_robsharenew_share_icon")},AE)},BE=(C,T)=>{C?T("分享到微信"):T()},yD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"icon icon-wechart")},zD);E("text",{},(N,C)=>{if(C)L(N,"")},BE)},DE=(C)=>{},EE=(C,T)=>{C?T("面对面扫一扫"):T()},CE=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"icon icon-qrcode")},DE);E("text",{},(N,C)=>{if(C)L(N,"")},EE)},uD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"bindtap","showPost");if(C)R.i(N,"c_train_wx_robsharenew_sharefriends_icon")},vD);E("view",{},(N,C)=>{if(C)L(N,"item")},yD);E("view",{},(N,C)=>{if(C)L(N,"item");if(C)O(N,"bindtap","showPost");if(C)R.i(N,"c_train_wx_robsharenew_shareface_icon")},CE)},FE=(C,T)=>{C?T("取消"):T()},sD=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},tD);E("view",{},(N,C)=>{if(C)L(N,"share-box")},uD);E("button",{},(N,C)=>{if(C)L(N,"btn-cancel");if(C)O(N,"hover-class","btn-cancel_hover");if(C)O(N,"bindtap","hideBackdrop")},FE)},rD=(C,T,E)=>{if(qD===1){E("view",{},(N,C)=>{if(C)L(N,"pop-foot-friend")},sD)}},GE,JE=(C)=>{},KE=(C,T)=>{C?T("保存抢票神器"):T()},IE=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"jiasu-post");if(C||K||!!U.sharePic||undefined)O(N,"src",D.sharePic||"")},JE);E("button",{},(N,C)=>{if(C)L(N,"btn btn-primary btn-post");if(C)O(N,"hover-class","btn-primary_hover");if(C)O(N,"bindtap","savePost");if(C||K||U.sharePic)R.d(N,"url",D.sharePic);if(C)R.i(N,"c_train_wx_robshare_savepost")},KE)},HE=(C,T,E)=>{if(GE===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-pop-box")},IE)}},LE,PE,RE=(C)=>{},SE=(C)=>{},QE=(C,T,E)=>{if(PE===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popHdSrc")||undefined)O(N,"src",X(D.themeConfig).popHdSrc||"")},RE)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||undefined)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-box.png?v=23011220")},SE)}},UE=(C)=>{},VE=(C,T)=>{C?T("是否告知您的好友你是谁？"):T()},WE,YE=(C,T)=>{C?T("告诉TA"):T()},ZE=(C,T)=>{C?T("告诉TA"):T()},XE=(C,T,E)=>{if(WE===1){E("button",{},(N,C)=>{if(C)L(N,"btn-blue");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($A?Z(U.themeConfig,"btnSrc"):undefined))||undefined)R.y(N,"background-image:url("+Y($A?X(D.themeConfig).btnSrc:"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png")+");color:#fff");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)O(N,"catchtap","getUserProfileAndAcce")},YE)}else{E("button",{},(N,C)=>{if(C)L(N,"btn-blue");var $A=X(D.themeConfig).open&&D.isInActivityTime;if(C||K||!!(Z(U.themeConfig,"open")||U.isInActivityTime||($A?Z(U.themeConfig,"btnSrc"):undefined))||undefined)R.y(N,"background-image:url("+Y($A?X(D.themeConfig).btnSrc:"http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png")+");color:#fff");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)O(N,"catchtap","empty");if(C)O(N,"open-type","getUserInfo");if(C)O(N,"bindgetuserinfo","getUserInfoAndAcce")},ZE)}},TE=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"tit-liuming")},UE);E("view",{},(N,C)=>{if(C)L(N,"txt")},VE);WE=D.canIUseGetUserProfile?1:0;B(WE,XE)},OE=(C,T,E,B)=>{PE=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(PE,QE);E("view",{},(N,C)=>{if(C)L(N,"jiasu-result-bd")},TE)},NE=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"pop-jiasu-result "+Y($A?"chunyun":""))},OE)},ME=(C,T,E)=>{if(LE===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid");if(C)O(N,"bindtap","hideBackdrop")},NE)}},X4=(C,T,E,B)=>{Y4=!D.newFeatureFlag?1:0;B(Y4,Z4);M9=X(D.calendarConfig).open||D.isInActivityTime&&D.themeConfig&&X(D.themeConfig).open&&X(D.themeConfig).bannerImg||X(D.shipinhaoBannerConfig).open&&D.sceneType==="F"?1:0;B(M9,N9);aA=D.isLogin&&!(D.isAccelerating&&D.acceState==0)&&X(D.toolbarAfterAssist).isToolsShow&&X(D.toolbarAfterAssist).toolsConfig&&X(X(D.toolbarAfterAssist).toolsConfig).length?1:0;B(aA,bA);gA=D.reshareInfo?1:0;B(gA,hA);vA=!D.moreAssistTaskNotShow&&!D.isChangeOrderFlag&&D.isLogin&&!D.closeAssistTaskContainer?1:0;B(vA,wA);E("taskModal",{},(N,C)=>{if(C||K||U.showTaskRulePanel)O(N,"show",D.showTaskRulePanel);A["showTaskRulePanel"][0]=(D,E,T)=>{O(N,"show",D.showTaskRulePanel);E(N)};if(C||K||undefined)O(N,"popupType",2);if(C||K||undefined)O(N,"maskClosable",true);if(C)R.v(N,"close","handleCloseRule",!1,!1,!1,!1)},BB);IB=!D.hideNewUserSwiper&&(!D.isLogin||D.canReceiveNewUserRights)?1:0;B(IB,JB);XB=X(D.robCalendar).open&&X(D.robCalendar).show&&!X(D.robCalendar).newBanner?1:X(D.robCalendar).open&&X(D.robCalendar).show&&X(D.robCalendar).newBanner?2:0;B(XB,YB);vB=D.reduceCoupon&&X(D.reduceCoupon).Status==0&&X(D.abtest).productAb=="B"?1:0;B(vB,wB);LC=X(D.friendList).length&&!D.newFeatureFlag?1:0;B(LC,MC);RC=X(D.assistedFriendsList).length&&D.newFeatureFlag?1:0;B(RC,SC);XC=false&&D.showType==="allFriendList"?1:0;B(XC,YC);jC=D.studentCardInfo&&!(D.isAccelerating&&D.acceState==0)?1:0;B(jC,kC);var $A=0;nC=X(X(D.couponItemListCashBack)[$A]).IsSend&&!D.newCustomerRightInfo&&!(D.isAccelerating&&D.acceState==0)?1:0;B(nC,oC);wC=X(D.bannerItemList).length&&X(D.arrivedCitys).length&&X(D.arrivedStations).length?1:0;B(wC,xC);BD=D.buList?1:0;B(BD,CD);HD=X(D.couponList).length?1:0;B(HD,ID);TD=X(D.ruleListSceneType).length&&!D.newFeatureFlag?1:0;B(TD,UD);YD=X(D.newruleList).length&&D.newFeatureFlag?1:0;B(YD,ZD);dD=D.bottomBannerHandle&&D.bottomBannerUrl?1:0;B(dD,eD);hD=D.acceState!==0&&!D.hasCollected&&D.collectFlag?1:0;B(hD,iD);kD=D.showMask==="acitivityPop"?1:0;B(kD,lD);qD=D.showMask==="share"?1:0;B(qD,rD);GE=D.showMask==="post"?1:0;B(GE,HE);LE=D.showMask=="getInfoPop"?1:0;B(LE,ME)},aE,cE,dE=(C,T,E,B,F,S,J)=>{var $A=I(cE);if(cE&&$A)$A(R,C,"",Object.create(null)).C(C,T,E,B,F,S,J)},bE=(C,T,E,B,F,S,J)=>{if(aE===1){cE="favoriteModal";B(cE,dE)}},eE,jE=(C)=>{},kE=(C)=>{},lE=(C)=>{},mE,pE,sE=(C,T)=>{C?T(" 助力成功！"):T()},tE=(C,T)=>{C?T("\n                    已为好友增加"):T()},uE,wE=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A)||U.GrabAccelNumber)||undefined?T(Y(Y(X(D.accePackages)[$A]*2||D.GrabAccelNumber)+"个")):T()},xE=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A)||U.GrabAccelNumber)||undefined?T(Y(Y(X(D.accePackages)[$A]||D.GrabAccelNumber)+"个")):T()},vE=(C,T,E)=>{if(uE===1){E("text",{},(N,C)=>{if(C)L(N,"tblue")},wE)}else{E("text",{},(N,C)=>{if(C)L(N,"tblue")},xE)}},rE=(C,T,E,B)=>{E("text",{},(N,C)=>{if(C)L(N,"super-subtit")},sE);E("text",{},(N,C)=>{},tE);uE=D.isSuperVip||D.OrderUserIsSuperMember?1:0;B(uE,vE);var $A=D.newFeatureFlag;C||K||!!U.newFeatureFlag||($A?undefined:undefined)?T(Y($A?"火箭":"助力包")):T()},zE=(C,T)=>{var $A=D.newFeatureFlag;C||K||!!(U.newFeatureFlag||($A?undefined:undefined))||undefined?T(Y(" 很遗憾，没有抽中"+Y($A?"火箭":"助力包"))):T()},yE=(C,T,E)=>{E("text",{},(N,C)=>{},zE)},qE=(C,T,E)=>{if(pE===1){E("view",{},(N,C)=>{if(C)L(N,"tit")},rE)}else{E("view",{},(N,C)=>{if(C)L(N,"tit")},yE)}},oE=(C,T,E,B)=>{var $A=D.curPkgIdx;pE=X(D.accePackages)[$A]!=="0"?1:0;B(pE,qE)},nE=(C,T,E)=>{if(mE===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-super-txt")},oE)}},iE=(C,T,E,B)=>{E("image",{},(N,C)=>{if(C)L(N,"img-top");if(C||K||undefined)O(N,"src","https://images3.c-ctrip.com/train/2023/zengzhang/v8.60/zhuli/img-top.png")},jE);E("image",{},(N,C)=>{if(C)L(N,"img-middle");if(C||K||!!Z(U.superPowerInfo,"imgUrl")||undefined)O(N,"src",X(D.superPowerInfo).imgUrl||"")},kE);E("button",{},(N,C)=>{if(C)L(N,"img-botm");var $A=D.hideShareFlag===1;if(C||K||!!U.hideShareFlag||($A?undefined:undefined))O(N,"open-type",$A?"":"share");if(C)O(N,"catchtap","saveAndShowPost");if(C)R.d(N,"share","superpower")},lE);mE=D.showMask==="success-pkg"?1:0;B(mE,nE)},hE=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-jiasu-super-box")},iE)},gE=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box ")},hE)},fE=(C,T,E)=>{if(eE===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid");if(C)O(N,"bindtap","hideBackdrop")},gE)}},AF,CF=(C)=>{},BF=(C,T,E)=>{if(AF===1){E("view",{},(N,C)=>{if(C)L(N,"jiasu-mask")},CF)}},DF,HF,JF=(C)=>{},KF=(C)=>{},IF=(C,T,E)=>{if(HF===1){E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||!!Z(U.themeConfig,"popHdSrc")||undefined)O(N,"src",X(D.themeConfig).popHdSrc||"")},JF)}else{E("image",{},(N,C)=>{if(C)L(N,"img-bg");if(C||K||undefined)O(N,"src","http://pic.c-ctrip.com/train/wechat/robshare/pop-xuesheng.png")},KF)}},NF=(C,OF,PF,QF,RF,SF,T,E)=>{var VF=(C,T)=>{C||K||Z(QF,"Price")?T(Y(X(OF).Price)):T()},UF=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"strong")},VF);C?T("元"):T()},YF=(C,T)=>{C||K||!!Z(QF,"Tag")||undefined?T(Y(X(OF).Tag||"学生专享")):T()},XF=(C,T,E)=>{C||K||Z(QF,"Tittle")?T(Y(X(OF).Tittle)):T();E("text",{},(N,C)=>{if(C)L(N,"tag");if(C)R.y(N,"background:#0086F6")},YF)},ZF=(C,T)=>{C||K||Z(QF,"SubTittle")?T(Y(X(OF).SubTittle)):T()},WF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"strong");if(C)R.y(N,"color:#0086F6")},XF);E("view",{},(N,C)=>{if(C)L(N,"s")},ZF)},TF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"lbox");if(C)R.y(N,"color:#0086F6")},UF);E("view",{},(N,C)=>{if(C)L(N,"cont")},WF)};E("view",{},(N,C)=>{if(C)L(N,"item");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-coupon2.png)")},TF)},MF=(C,T,E,B,F)=>{F(D.couponListWillStu||[],null,U?!!(U.couponListWillStu||Q.a([]))||undefined:undefined,null,NF)},OF=(C)=>{},PF=(C,T)=>{C?T("开心收下"):T()},LF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-list")},MF);E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-after");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-xuesheng-after.png)")},OF);E("button",{},(N,C)=>{if(C)L(N,"btn-blue");if(C)R.y(N,"background-image:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-btn.png);color:#fff");if(C)O(N,"hover-class","btn-hotel-share_hover");if(C)O(N,"bindtap","recieveNewCoupon");if(C)R.d(N,"subtype","0");if(C)R.d(N,"activitycode","e10adc3949ba59abbe56e057f20f883e")},PF)},QF=(C)=>{},GF=(C,T,E,B)=>{HF=X(D.themeConfig).open&&D.isInActivityTime?1:0;B(HF,IF);E("view",{},(N,C)=>{if(C)L(N,"jiasu-coupon-box")},LF);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideSuccessPkg")},QF)},FF=(C,T,E)=>{E("view",{},(N,C)=>{var $A=D.isNationalActivityOpen;if(C||K||!!(U.isNationalActivityOpen||($A?undefined:undefined))||undefined)L(N,"pop-jiasu-result "+Y($A?"chunyun":""))},GF)},EF=(C,T,E)=>{if(DF===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid")},FF)}},RF,WF=(C,T)=>{C?T("元"):T()},VF=(C,T,E)=>{C||K||!!Z(U.newCustomerRightInfo,"OriginPrice")||undefined?T(Y("\n                "+Y(X(D.newCustomerRightInfo).OriginPrice))):T();E("view",{},(N,C)=>{if(C)L(N,"yuan")},WF)},XF=(C,T)=>{var $A=0;C||K||Z(Z(Z(U.newCustomerRightInfo,"RightList"),$A),"desc1")?T(Y(X(X(X(D.newCustomerRightInfo).RightList)[$A]).desc1)):T()},YF,bF=(C)=>{},aF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"img")},bF)},dF=(C)=>{},cF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"img")},dF)},ZF=(C,T,E)=>{if(YF===1){E("button",{},(N,C)=>{if(C)L(N,"btn");if(C)O(N,"bindtap","loginAndReceiveRights")},aF)}else{E("button",{},(N,C)=>{if(C)L(N,"btn");if(C)R.v(N,"tap","goNewCustomerPage",!1,!1,!1,!1)},cF)}},UF=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"price")},VF);E("view",{},(N,C)=>{if(C)L(N,"sub")},XF);YF=!D.isLogin?1:0;B(YF,ZF)},eF=(C)=>{},TF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"box")},UF);E("view",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},eF)},SF=(C,T,E)=>{if(RF===1){E("view",{},(N,C)=>{if(C)L(N,"pop-xinke-ab")},TF)}},fF,iF=(C,T)=>{var $A=D.curPkgIdx;C||K||!!(U.curPkgIdx||Z(U.accePackages,$A))||undefined?T(Y("好友已获得"+Y(X(D.accePackages)[$A])+"份助力包")):T()},kF,nF=(C,T)=>{var $A=0;C||K||Z(Z(U.couponItemListCashBack,$A),"Price")?T(Y(X(X(D.couponItemListCashBack)[$A]).Price)):T()},mF=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"price")},nF)},lF=(C,T,E)=>{if(kF===1){E("view",{},(N,C)=>{var $A=!D.newCustomerRightInfo;if(C||K||!!(U.newCustomerRightInfo||($A?undefined:undefined))||undefined)L(N,"item fanxian "+Y($A?"widen":""))},mF)}},oF,rF=(C,T)=>{C||K||Z(U.newCustomerRightInfo,"OriginPrice")?T(Y(X(D.newCustomerRightInfo).OriginPrice)):T()},qF=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"price")},rF)},pF=(C,T,E)=>{if(oF===1){E("view",{},(N,C)=>{if(C)L(N,"item xinke")},qF)}},jF=(C,T,E,B)=>{kF=X(D.couponItemListCashBack).length?1:0;B(kF,lF);oF=D.newCustomerRightInfo?1:0;B(oF,pF)},tF=(C)=>{},sF=(C,T,E)=>{var $B=0;var $A=X(X(D.couponItemListCashBack)[$B]).IsSend&&!D.newCustomerRightInfo;C||K||!!(Z(Z(U.couponItemListCashBack,$B),"IsSend")||U.newCustomerRightInfo)||($A?undefined:undefined)?T(Y($A?"购票并提现":"立即领取")):T();E("text",{},(N,C)=>{if(C)L(N,"ifont-triangle")},tF)},uF=(C)=>{},hF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"txt")},iF);E("view",{},(N,C)=>{var $A=!D.newCustomerRightInfo;if(C||K||!!(U.newCustomerRightInfo||($A?undefined:undefined))||undefined)L(N,"bd "+Y($A?"widen":""))},jF);E("button",{},(N,C)=>{var $A=!D.newCustomerRightInfo;if(C||K||!!(U.newCustomerRightInfo||($A?undefined:undefined))||undefined)L(N,"btn breathe "+Y($A?"widen":""));if(C)O(N,"bindtap","receiveCombineGifts");var $B=0;if(C||K||Z(Z(U.couponItemListCashBack,$B),"IsSend"))R.d(N,"issend",X(X(D.couponItemListCashBack)[$B]).IsSend);var $C=D.newCustomerRightInfo&&X(D.couponListWillCashBack).length;var $D=D.newCustomerRightInfo&&!X(D.couponItemListCashBack).length;var $E=!D.newCustomerRightInfo&&X(D.couponListWillCashBack).length;if(C||K||!!(U.newCustomerRightInfo||Z(U.couponListWillCashBack,"length"))||($C?undefined:!!(U.newCustomerRightInfo||Z(U.couponItemListCashBack,"length"))||($D?undefined:!!(U.newCustomerRightInfo||Z(U.couponListWillCashBack,"length"))||($E?undefined:undefined))))R.d(N,"ubtKey",$C?"train_grab_nebiecashbtn":$D?"train_grab_newbiebtn":$E?"train_grab_cashbtn":"train_grab_cashusebtn")},sF);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideSuccessPkg");if(C)R.d(N,"type","end")},uF)},gF=(C,T,E)=>{if(fF===1){E("view",{},(N,C)=>{if(C)L(N,"pop-fanxian-xinke")},hF)}},vF,zF=(C)=>{},AG,CG=(C,T)=>{C?T("我已在携程抢票成功，感谢支持"):T()},DG=(C,T)=>{C?T("我已无需助力，感谢支持"):T()},EG=(C,T)=>{C?T("您已无法帮我助力，感谢支持"):T()},BG=(C,T,E)=>{if(AG===1){E("view",{},(N,C)=>{if(C)L(N,"txt")},CG)}else if(AG===2){E("view",{},(N,C)=>{if(C)L(N,"txt")},DG)}else{E("view",{},(N,C)=>{if(C)L(N,"txt")},EG)}},yF=(C,T,E,B)=>{E("view",{},(N,C)=>{if(C)L(N,"avatar");if(C||K||!!U.selfAvatar||undefined)R.y(N,"background: url("+Y(D.selfAvatar||"https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png")+") no-repeat;background-size: 100% 100%;")},zF);AG=D.acceSuccess?1:!D.isAccelerating?2:0;B(AG,BG)},HG=(C,T)=>{var $A=0;C||K||Z(Z(U.couponItemListCashBack,$A),"Price")?T(Y(X(X(D.couponItemListCashBack)[$A]).Price)):T()},GG=(C,T,E)=>{E("text",{},(N,C)=>{if(C)L(N,"price")},HG)},FG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"item fanxian widen")},GG)},IG=(C,T)=>{C?T("立即提现"):T()},JG=(C)=>{},xF=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"dialog-hd")},yF);E("view",{},(N,C)=>{if(C)L(N,"bd");if(C)R.y(N,"margin-top: 378rpx;")},FG);E("button",{},(N,C)=>{if(C)L(N,"btn breathe widen");if(C)O(N,"bindtap","receiveCombineGifts");if(C)R.d(N,"ubtKey","train_grab_noacccsharebtn")},IG);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed");if(C)O(N,"bindtap","hideBackdrop")},JG)},wF=(C,T,E)=>{if(vF===1){E("view",{},(N,C)=>{if(C)L(N,"pop-fanxian-xinke new")},xF)}},KG,MG,NG=(C,T,E,B,F,S,J)=>{var $A=I(MG);if(MG&&$A)$A(R,C,{taskRwardInfo:D.taskRwardInfo,showMask:D.showMask},K||(U?{taskRwardInfo:U.taskRwardInfo,showMask:U.showMask}:Object.create(null))).C(C,T,E,B,F,S,J)},LG=(C,T,E,B,F,S,J)=>{if(KG===1){MG="rob-coupon-pop";B(MG,NG)}},OG,QG,RG=(C,T,E,B,F,S,J)=>{var $A=I(QG);if(QG&&$A)$A(R,C,{taskRwardInfo:D.taskRwardInfo,taskCountDownText:D.taskCountDownText,showMask:D.showMask},K||(U?{taskRwardInfo:U.taskRwardInfo,taskCountDownText:U.taskCountDownText,showMask:U.showMask}:Object.create(null))).C(C,T,E,B,F,S,J)},PG=(C,T,E,B,F,S,J)=>{if(OG===1){QG="rob-coupon-pop";B(QG,RG)}},SG,WG=(C)=>{},XG=(C,T)=>{C?T("已为您的好友助力成功"):T()},aG=(C)=>{},bG=(C,T)=>{C||K||!!Z(U.redBookAssistPackage,"couponNum")||undefined?T(Y(Y(X(D.redBookAssistPackage).couponNum)+"个助力包")):T()},ZG=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"kuaisu");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_sudu.png")},aG);E("text",{},(N,C)=>{if(C)L(N,"speed")},bG)},dG=(C)=>{},eG=(C,T)=>{C||K||!!Z(U.redBookAssistPackage,"Price")||undefined?T(Y("省下￥"+Y(X(D.redBookAssistPackage).Price))):T()},cG=(C,T,E)=>{E("image",{},(N,C)=>{if(C)L(N,"sheng");if(C)O(N,"src","https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/xiaochengxu_zhulirenwu/icon_yuan.png")},dG);E("text",{},(N,C)=>{},eG)},YG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tag-container tag-left")},ZG);E("view",{},(N,C)=>{if(C)L(N,"tag-container tag-right")},cG)},fG=(C,T)=>{C?T("我知道了"):T()},VG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"task-reward-background")},WG);E("view",{},(N,C)=>{if(C)L(N,"task-reward-title")},XG);E("view",{},(N,C)=>{if(C)L(N,"task-reward-tags")},YG);E("button",{},(N,C)=>{if(C)L(N,"task-reward-btn");if(C)O(N,"bindtap","onClickHideTaskPop")},fG)},UG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"pop-mid-box")},VG)},TG=(C,T,E)=>{if(SG===1){E("view",{},(N,C)=>{if(C)L(N,"pop-mid task-reward-pop")},UG)}},gG,iG=(C)=>{},kG=(C,T)=>{C?T("先领券后下单更优惠"):T()},mG=(C,T)=>{C?T("元"):T()},lG=(C,T,E)=>{C?T("?"):T();E("text",{},(N,C)=>{},mG)},nG=(C)=>{},oG=(C)=>{},jG=(C,T,E)=>{E("view",{},(N,C)=>{if(C)L(N,"tit")},kG);E("view",{},(N,C)=>{if(C)L(N,"price")},lG);E("button",{},(N,C)=>{if(C)O(N,"bindtap","onClickLoginAndReceive")},nG);E("text",{},(N,C)=>{if(C)L(N,"ifont-closed-line");if(C)O(N,"bindtap","hideBackdrop")},oG)},hG=(C,T,E)=>{if(gG===1){E("view",{},(N,C)=>{if(C)L(N,"backmask active")},iG);E("view",{},(N,C)=>{if(C)L(N,"pop-xinke-bag")},jG)}},R4=(C,T,E,B)=>{S4=D.showLoading?1:0;B(S4,T4);E("view",{},(N,C)=>{var $A=D.showMask;var $B=X(D.themeConfig).chunyun;if(C||K||!!(U.showMask||($A?undefined:undefined)||Z(U.themeConfig,"chunyun")||($B?undefined:undefined))||undefined)L(N,"new "+Y($A?"fixbg":"")+" "+Y($B?"chunyun":""));var $C=(!D.isAccelerating||D.acceState!==0)&&D.isLogin&&!D.hasSubscribedTicket&&D.subscribeTicketToggle&&D.isShowSubsribeTemp;if(C||K||!!(U.isAccelerating||U.acceState||U.isLogin||U.hasSubscribedTicket||U.subscribeTicketToggle||U.isShowSubsribeTemp||($C?undefined:undefined))||undefined)R.y(N,"padding-bottom: "+Y($C?"100rpx":0)+";")},X4);aE=D.showMask==="guide"?1:0;B(aE,bE);eE=X(D.lottery).hasResult&&D.showMask==="success-pkg"&&D.isShowSuperPowerLottery?1:0;B(eE,fE);AF=D.showMask=="couponStu"?1:0;B(AF,BF);DF=D.showMask=="couponStu"?1:0;B(DF,EF);RF=D.showMask=="newCustomerPopAb"?1:0;B(RF,SF);fF=D.showMask=="combineGifts"?1:0;B(fF,gF);vF=D.showMask=="cashbackGuide"?1:0;B(vF,wF);KG=D.showMask==="assistTaskSucceed"?1:0;B(KG,LG);OG=D.showMask==="assistTaskReceived"?1:0;B(OG,PG);SG=D.showMask==="redBookAssistSucceed"?1:0;B(SG,TG);gG=D.showMask==="newGuestRightUpPop"?1:0;B(gG,hG)},c=(C,T,E,B)=>{d=D.showMask==="lottery"?1:0;B(d,e);d0=D.showMask&&D.showMask!=="ticketPop"?1:0;B(d0,e0);h0=X(D.lottery).hasResult&&D.showMask==="success-pkg"&&!D.isShowSuperPowerLottery?1:0;B(h0,i0);R1=D.showMask==="blind-box-assist-pop"?1:0;B(R1,S1);n1=D.showMask==="special-arm-assist-pop"?1:0;B(n1,o1);w1=D.showMask==="replace-seat-assist-pop"?1:0;B(w1,x1);F2=D.showMask==="lost-user-assist-pop"?1:0;B(F2,G2);J2=D.showMask=="coupon"?1:0;B(J2,K2);e2=D.showMask==="addQiweiAssist"?1:0;B(e2,f2);u2=D.showMask==="addQiweiAfterAssistSuccess"?1:0;B(u2,v2);K3=D.showMask==="showLikeVideoModal"?1:0;B(K3,L3);U3=D.showMask=="shareGuide"&&D.assistTaskStatus!==5&&!D.needPopClose?1:0;B(U3,V3);E("view",{},(N,C)=>{var $A=D.showMask==="reshareRule";if(C||K||!!(U.showMask||($A?undefined:undefined))||undefined)L(N,"ruleCard backmask "+Y($A?"active":""));if(C)O(N,"bindtap","hideBackdrop")},e3);l3=D.showMask=="newCustmerRightUnPop"?1:0;B(l3,m3);E("newGuestPop",{},(N,C)=>{if(C||K||!!U.showMask||undefined)O(N,"visible",D.showMask==="newGuestRightPop");if(C||K||!!(U.newGuestReceivedPopData||U.newCustomerRightInfo)||undefined)O(N,"data",D.newGuestReceivedPopData||D.newCustomerRightInfo);A["newGuestReceivedPopData"][0]=(D,E,T)=>{O(N,"data",D.newGuestReceivedPopData||D.newCustomerRightInfo);E(N)};if(C||K||undefined)O(N,"isFixed",false);if(C)R.v(N,"close","hideNewGuestRightPopBackDrop",!1,!1,!1,!1)},t3);x3=D.showMask==="showShareImage"||D.showMask==="showShareImageWithoutSave"?1:0;B(x3,y3);E("view",{},(N,C)=>{if(C)L(N,"view-check");if(C)O(N,"bindanimationend","viewReadyHandle")},G4);E("subscribeGuide",{},(N,C)=>{if(C||K||U.subscribeGuideFlag)O(N,"visible",D.subscribeGuideFlag);A["subscribeGuideFlag"][0]=(D,E,T)=>{O(N,"visible",D.subscribeGuideFlag);E(N)};if(C||K||U.subVideoSource)O(N,"videoSrc",D.subVideoSource);A["subVideoSource"][0]=(D,E,T)=>{O(N,"videoSrc",D.subVideoSource);E(N)}},H4);I4=D.isLogin&&!D.hasSubscribedTicket&&D.subscribeTicketToggle&&D.isShowSubsribeTemp&&D.showOneTagToOpen?1:0;B(I4,J4);E("scroll-view",{},(N,C)=>{if(C)R.y(N,"display: flex; flex-direction: column; flex: 1; width: 100%; overflow: auto;");if(C)O(N,"scroll-y",true);if(C)O(N,"type","list");if(C||K||undefined)O(N,"show-scrollbar",false);if(C)O(N,"bindtap","onClickWindow")},R4)},a=(C,T,E)=>{E("skyline_bar",{},(N,C)=>{if(C)O(N,"back",true);if(C)O(N,"title","携程抢票");if(C||K||U.skylineBarBackground)O(N,"background",D.skylineBarBackground);A["skylineBarBackground"][0]=(D,E,T)=>{O(N,"background",D.skylineBarBackground);E(N)};if(C)O(N,"color","#fff");if(C)R.v(N,"lefttap","goCHome",!1,!1,!1,!1)},b);E("view",{},(N,C)=>{if(C)L(N,"scroll-wrap")},c)};;return {C:a,B:A}};return Object.assign(function(R){return H[R]},{_:H})})(),}});
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/common/components/NewCustomerRight/index.wxss'] = setCssToHead([[2,"./pages/train/common/pop-box.wxss"],[2,"./pages/train/common/iconfont.wxss"],".",[1],"new-guest-received-pop{background:linear-gradient(-40.18deg,#ff0075 13.43%,#ff7900 75.64%);border:",[0,4]," solid #fffb00;border-radius:",[0,34],";box-shadow:0 0 ",[0,48]," #fff;left:50%;opacity:0;pointer-events:none;position:fixed;top:50%;transform:translate(-50%,0);transition:all .3s linear;width:calc(100vw - ",[0,88],");z-index:3002}\n.",[1],"new-guest-received-pop.",[1],"active{opacity:1;pointer-events:all;transform:translate(-50%,-50%)}\n.",[1],"new-guest-received-pop .",[1],"y-box{position:relative}\n.",[1],"new-guest-received-pop .",[1],"y-box::after{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/guang-shang.png) no-repeat;background-size:100% 100%;content:\x22\x22;height:",[0,64],";position:absolute;right:0;top:0;transform:translateY(",[0,-152],");width:",[0,280],"}\n.",[1],"new-guest-received-pop .",[1],"y-bg{background:#fff;border-radius:",[0,32],";box-shadow:0 0 ",[0,24]," #fff;box-sizing:border-box;margin:0 auto;overflow:hidden;padding:",[0,64]," ",[0,16]," 60px;position:relative;text-align:center;transform:translateY(",[0,-120],");width:",[0,634],";z-index:1}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"slogan{height:",[0,46],";left:50%;position:absolute;top:0;transform:translateX(-50%);width:",[0,208],"}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"tit{display:block;font-size:",[0,36],";font-weight:600;line-height:",[0,44],";margin-bottom:",[0,26],"}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"tit .",[1],"p{color:#f73452}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"box{background:linear-gradient(0deg,#fff5e7,#fff2ed);border-radius:",[0,12],";overflow:hidden;padding:",[0,30]," ",[0,36],";position:relative}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"tag{background:#e7c09c;border-radius:0 0 0 ",[0,12],";color:#fff;font-size:",[0,20],";padding:",[0,2]," ",[0,8],";position:absolute;right:0;top:0}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"list{align-items:center;display:flex;justify-content:space-between}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"box .",[1],"list .",[1],"item .",[1],"icon{display:block;margin:0 auto}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"item{color:#955d32;width:",[0,168],"}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"icon{height:",[0,90],";margin-bottom:",[0,4],";width:",[0,90],"}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"title{font-size:",[0,28],";font-weight:600;line-height:",[0,36],"}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"desc{font-size:",[0,24],";line-height:",[0,30],"}\n.",[1],"new-guest-received-pop .",[1],"r-bg{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/hb-qian2.png) no-repeat;background-position:center ",[0,-4],";background-size:100% 100%;bottom:",[0,-14],";height:",[0,288],";left:0;position:absolute;width:100%;z-index:1}\n.",[1],"new-guest-received-pop .",[1],"r-bg::after{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/guang-xia.png) no-repeat;background-size:100% 100%;bottom:",[0,10],";content:\x22\x22;height:",[0,64],";left:0;position:absolute;transform:translateY(50%);width:",[0,280],"}\n.",[1],"new-guest-received-pop .",[1],"ifont-close{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/Cancel.png) no-repeat;background-size:100% 100%;bottom:",[0,-100],";height:",[0,60],";left:50%;position:absolute;transform:translateX(-50%);width:",[0,60],"}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"cash-box{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/yhq.png) no-repeat,linear-gradient(0deg,#fff5e7 6.62%,#ffeded 97.82%);background-position:bottom;background-size:contain;border-radius:",[0,12],";box-sizing:border-box;height:",[0,136],";margin-bottom:",[0,10],";overflow:hidden;position:relative}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"cash-box .",[1],"tag{background:#fb899a}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"cash-box .",[1],"item{align-items:center;display:flex;height:",[0,138],";margin:auto;padding-left:",[0,24],";width:100%;width:148px}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"cash-box .",[1],"item .",[1],"text{align-items:flex-start;display:flex;flex-direction:column;margin-left:",[0,20],"}\n.",[1],"new-guest-received-pop .",[1],"y-bg .",[1],"add{height:",[0,62],";left:50%;position:absolute;top:",[0,244],";transform:translateX(-50%);width:",[0,62],";z-index:1}\n.",[1],"backmask-absolute{position:absolute}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/common/components/NewCustomerRight/index.wxss:1:1)",{path:"./pages/train/common/components/NewCustomerRight/index.wxss"});__wxAppCode__['pages/train/common/components/SwiperBanner/banner.wxss'] = setCssToHead([".",[1],"banner-outter{background-color:#fff;overflow:hidden;transform:translateY(0)}\n.",[1],"banner-outter wx-swiper{width:100%}\n.",[1],"banner-outter wx-image{height:100%;width:100%}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/common/components/SwiperBanner/banner.wxss:1:126)",{path:"./pages/train/common/components/SwiperBanner/banner.wxss"});__wxAppCode__['pages/train/robshare/SubscribeGuide/index.wxss'] = setCssToHead([[2,"./pages/train/common/pop-box.wxss"],[2,"./pages/train/common/iconfont.wxss"],".",[1],"save-task-pop{background:#fff;border-radius:",[0,32],";box-sizing:border-box;left:50%;object-fit:contain;position:absolute;top:25%;transform:translate(-50%,-50%);z-index:3030}\n.",[1],"save-task-pop .",[1],"save-task-pop-body{align-items:center;border-radius:",[0,12],";display:flex;flex-direction:column;height:",[0,576],";opacity:0;width:",[0,648],"}\n.",[1],"save-task-pop .",[1],"save-task-pop-body.",[1],"body-show{opacity:1}\n.",[1],"save-task-pop-shadow{background-color:#000;bottom:0;height:100%;left:0;opacity:.5;position:absolute;right:0;top:0;width:100%;z-index:999}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/robshare/SubscribeGuide/index.wxss:1:1)",{path:"./pages/train/robshare/SubscribeGuide/index.wxss"});__wxAppCode__['pages/train/robshare/loreal_bar/index.wxss'] = setCssToHead([".",[1],"weui-navigation-bar{color:rgba(0,0,0,.9);overflow:hidden;width:100vw}\n.",[1],"weui-navigation-bar__placeholder{background:#f7f7f7;position:relative}\n.",[1],"weui-navigation-bar__inner,.",[1],"weui-navigation-bar__inner .",[1],"weui-navigation-bar__left{align-items:center;display:flex;flex-direction:row}\n.",[1],"weui-navigation-bar__inner{box-sizing:border-box;padding-right:95px;position:relative;width:100vw}\n.",[1],"weui-navigation-bar__inner .",[1],"weui-navigation-bar__left{box-sizing:border-box;padding-left:16px;position:relative;width:95px}\n.",[1],"weui-navigation-bar__btn_goback_wrapper{margin:-11px -18px -11px -16px;padding:8px 0 8px 16px}\n.",[1],"weui-navigation-bar__inner .",[1],"weui-navigation-bar__left .",[1],"weui-navigation-bar__btn_goback{background-image:url(data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAMgAAADICAYAAACtWK6eAAAAAXNSR0IArs4c6QAACrxJREFUeF7tnQtynTgQRWFlE68s8crirIyx7EdCnAf6cLv1O66amqkCJPXte6QWD5h14Q8FUOBUgRVtUAAFzhUAENyBAhcKAAj2QAEAwQMoUKYAK0iZblw1iQIA0kCit237tixL+Oe/ZVl+hSGt6/qjgaFNPwQAqWyBbdsCCN9PhvEKKHUTBCAV9d+27edj5bgaxdu6ri8Vhzl11wBSKf2JcOyjA5JKeQKQCsJnwgEkFXK0dwkgjuI/NuOhrCr9e3vfv4d9Sfg3fw4KAIiDyKELARzHkb4AiU/iAMRBZzEc+4iBxCF3AGIsshEcQGKcN/YgDgIbwwEkDjlkBTESOfIDoLpXflBUK/poD0AMhHWGY48ASAxyCSBiUSvBASTiPLIHMRC0MhxAYpBTVhCRqI3AASSifLKCCIUUwvH6GNbZ0705o2ZPkqPWybmsIDdFVMKxP9pu0ebNMKe9HEBupN7SyJZt3wh5uksBpDDlHgb26KMw/GkuA5CCVHsa17OvAimGvwRAMlNc+C7Hs16SN9FAkpkk4ekAkiFmDTj24Qkh4e3EjJwDSKJYNeEAksQkGZwGIAmiCuG4/Q6H8AlhVpKE3ANIRKSW4DisJOEbWnde3d2bApJI/gHkRKDHTB1+0Q5mvPt3e+X4OgDlSsJ77ufpBZAn2gjNF1qXw2GwkpiO8+7sUvN6APmivhAOly+QCMcLJE9IBJCDKEKzudf2Le6Vas78qr4B5KFkz3AcSq6UT5mmeMesLEzpvKVzAOTzm1VXH5DOyZf7yvFk866CJPmX/hyBejt3ekBGgsNgJZkekqkBGRGOAySqVXFqSKYFRAhHswaaIUbrkm1KQGYyzkyxWsAyHSAzGmbGmFWwTAXIzEaZOfY7sEwDCAaR3s5udt91B4Zn104BCHD8ST1a5CE0PCAY4l9DoEk6JEMDInw+abiSAkjSIBkWEOCIG0AISfVHbOLRlp0xJCDAkW4GILnWajhAhHBM80TrCE8yp08JeWcOBQhw5CX/eDaQPNduCEBaf3+83La+VyohGeU99+4BESY1uHGasuoMPfT8W5muAREm0+X9cd/1oLw3oa7dTzrdAiJM4rC3KMsR+bySPd2ydAkIcNy1fvr1s0PSHSDct083t+pMISTdPZHQFSDAobJ8fjuzQtINIMCRb2r1FcIcdLOSdAHIjIlRm1vV3my5aB6Q2RKiMrJlOzPlpGlAZkqEpaEt2p4lN80CMksCLMzr1eYMOWoSkBmE9zKxdT+j56o5QEYX3NqwNdofOWdNATKy0DWM69nnqLlrBpBZf4jyNLF1XyNC0gQgwGFtXb/2hZA08RBpdUCAw8+8Xj2NBElVQIRwTP+ik5f5U/sZ5YnraoAAR6rV+j1vBEjcAeH98X4NXzJyISShe/dKwRWQ3sUqMQjXfLyZ+G1ZlvD/TlT8uULiBohQJN4fV9jMuQ1h/l1XEhdAhOI0cevP2VtDddfb3tMcEOAYyt+SYHqCxBSQke6HS5xBI78VEEJi+naiGSDAAQ0xBXqAxAQQ4IhZg+O7AkKvmKwkckBaDxhrtqdAy56RAtJyoO3ZghEdFWjVOzJAWg0QG/ajQIsekgDSYmD92IKRtryS3AYEODC4WoGWPHULkJYCUSeJ9uoq0Iq3igFpJYC6aaR3SwVa8FgRID38wGOZONr2U6A2JNmAAIefOejpUwEhJNkPu2YBAhxYtpYCtSBJBkQIR3if49cToQPd4Rh/KPBUgRpPhicBIoQjJfUmz9SkdMw57SvgDUkUEGc49gwBSfterTZCT0guARHWfSViAkmJapNc4wXJKSDCAdxJmesL+ncGyrVaBYL/YntSoUdPfXYFyI/3O2zftWFntwYg2ZL1e8HFJ6EuqwnBNuC0/StAwmdawudaav5RZtVU37HvhHL+8ms2NyE5/X0EQBxNQFfPFUiAY7/w8oe+G5AUrSDKj32VeoMVpFS5jq7b3gnJGO5l2V0ICYBkJIBTHRUo2GhHHxfJWJE+Il3X9bSSavk2bxg7K4ijWWt0lWvm931xFJAQR0a7lx5L+aGw5t0sAKnhWsc+M4z8e1RXM/5x6AltR/0VBeRAY/hP79u+0QAcc0lXBgokmPifXlMBeXg37KXDP7t39+f9greiz/4lAaLSJXMzRomlEr7hdqwBuRs6gNxVkOtvKQAgB/lYQW55aciLAQRAhjS2KigAARCVl4ZsB0AAZEhjq4ICEABReWnIdgAEQIY0tiooAAEQlZeGbAdAAGRIY6uCAhAAUXlpyHYABECGNLYqKAABEJWXhmwHQABkSGOrggKQQQB5vPmm8kX1dlIe9fYYJIB0DMjFZ2g8vOPRx+vjDb3oexFWgwGQTgEpSZyViRzarfZiWonOOS9M3dWO90FOFCx4NP9uLmpfX+UjfQDS4QpSkrTa7hb0n/QxBEE/fzVRojUryB8Jqyz9E64eH4p7Gm9PMYB0toIUfKdJPanWbM+9zAIQAKlp+Ny+AeSLYmzSvwjCChL/FE4udVfns4Kwgij9ZN0WKwgryLXHWEFYQY4OocSixDoqwArCCsIKcqEAgACICSAfzzRZbxAy2z9+jzb1UgABEBNA3I0Vc3zhXso9Du5izXEXy91YABJTQHOcTbpmkw4ghX5kBWEFKbTOvcsose7pt1/NCsIKwm3eC5YABEAABEDSl9teSpNYRL3EwR6EPUjMyybHAUQjKyUWJRYlFiVW+mzSy8wbi6iXOCixKLFiXjY5DiAaWSmxKLEosSix0meTXmbeWES9xEGJRYkV87LJcQDRyEqJRYlFiUWJlT6b9DLzxiLqJQ5KLEqsmJdNjgOIRlZKLEosSixKrPTZpJeZNxZRL3FQYlFixbxschxANLJSYlFiUWJRYqXPJr3MvLGIeomDEosSK+Zlk+MAopGVEosSixKLEit9Null5o1F1EsclFiUWDEvmxwHEI2slFiUWJRYlFjps0kvM28sol7ioMSixIp52eQ4gGhkpcSixKLEosRKn016mXljEfUSByUWJVbMyybHAUQjKyUWJRYlFiVW+mzSy8wbi6iXOCixKLFiXjY5DiAaWSmxKLEosSix0meTXmbeWES9xEGJRYkV87LJcQDRyEqJRYlFiUWJlT6b9DLzxiLqJQ5KLEqsmJdNjgOIRlZKLEosSixKrPTZpJeZNxZRL3FQYlFixbxschxANLJSYlFiUWJ1XGJppgH7Vl7WdX2z7ya9h8IVJL2Dimeu6+o2sbt1FPTc3gvOirpadg0glup+aRtAHMUWdQUgIiFTmgGQFJXaOgdAHPMBII5ii7oCEJGQKc0ASIpKbZ0DII75GBmQn8uyfHPU0qsrAPFSelkWAHEUW9GVZ8JyxjvoXcPX97u8P3J0uHOu923esHqEVWSkP9eE5Qi3bduIK7ar3q6APH4LGS1pzZVXO0QD/lj4tq7rS84kcffcGoCMtIq4zmYlyS55GLCkH6dr3Ccjd0AOs1uoI787CavuJjxWEuBo6vGSsyAHgKSa3tUA+QKK2sBW7X0A0QsYX0V4lFw93UWsrnd1QKycTLsooFAAQBQq0sawCgDIsKklMIUCAKJQkTaGVQBAhk0tgSkUABCFirQxrAIAMmxqCUyhAIAoVKSNYRUAkGFTS2AKBQBEoSJtDKsAgAybWgJTKAAgChVpY1gF/gdZsbtBekpbCgAAAABJRU5ErkJggg\x3d\x3d);background-position:50%;background-repeat:no-repeat;background-size:24px 24px;border-radius:30px;font-size:12px;height:30px;width:30px}\n.",[1],"weui-navigation-bar__inner .",[1],"weui-navigation-bar__center{align-items:center;display:flex;flex:1;flex-direction:column;font-size:17px;font-weight:700;justify-content:center;position:relative;text-align:center}\n@media(prefers-color-scheme:dark){.",[1],"weui-navigation-bar{color:hsla(0,0%,100%,.8)}\n.",[1],"weui-navigation-bar__inner{background-color:#1f1f1f}\n}",],undefined,{path:"./pages/train/robshare/loreal_bar/index.wxss"});__wxAppCode__['pages/train/robshare/robTaskModal/index.wxss'] = setCssToHead([".",[1],"mkt-mask{background:rgba(0,0,0,.6);height:100vh;position:fixed;width:100vw}\n.",[1],"mkt-mask,.",[1],"mkt-mask_transparent{bottom:0;left:0;position:fixed;right:0;top:0;z-index:1000}\n.",[1],"mkt-dialog.",[1],"mkt-dialog_hidden,.",[1],"mkt-mask.",[1],"mkt-mask_hidden{opacity:0;transform:scale3d(1,1,0)}\n.",[1],"mkt-mask{opacity:1;transform:scale3d(1,1,1);transition:all .2s ease-in}\n.",[1],"mkt-dialog{border-radius:12px;left:50%;max-height:90%;min-height:",[0,200],";top:50%;transform:scale3d(1,1,1) translate(-50%,-50%);transition:all .2s ease-in}\n.",[1],"mkt-dialog,.",[1],"mkt-dialog-2{background-color:#fff;display:flex;flex-direction:column;opacity:1;position:fixed;text-align:center;z-index:5000}\n.",[1],"mkt-dialog-2{animation:up .1s linear forwards;border-radius:",[0,24]," ",[0,24]," 0 0;bottom:0;left:0;max-height:70%;min-height:",[0,400],";width:100vw}\n@keyframes up{0%{transform:translateY(100%)}\n100%{transform:translateY(0)}\n}@keyframes down{0%{transform:translateY(0)}\n100%{transform:translateY(100%)}\n}.",[1],"mkt-skyline-wrap .",[1],"mkt-mask,.",[1],"mkt-skyline-wrap .",[1],"mkt-mask_transparent{position:absolute}\n.",[1],"mkt-skyline-wrap .",[1],"mkt-dialog.",[1],"mkt-dialog_hidden{opacity:0;transform:scale3d(1,1,0)}\n.",[1],"mkt-skyline-wrap .",[1],"mkt-mask.",[1],"mkt-mask_hidden{display:none}\n.",[1],"mkt-skyline-wrap .",[1],"mkt-dialog,.",[1],"mkt-skyline-wrap .",[1],"mkt-dialog-2{position:absolute}\n",],undefined,{path:"./pages/train/robshare/robTaskModal/index.wxss"});__wxAppCode__['pages/train/robshare/skyline.wxss'] = setCssToHead([[2,"./pages/train/common/components/favoriteModal/favoriteModal.wxss"],[2,"./pages/train/common/components/StudentCard/studentcard.wxss"],[2,"./pages/train/common/iconfont.wxss"],[2,"./pages/train/common/components/robCouponPop/robCouponPop.wxss"],[2,"./pages/train/common/components/NewCustomerRight/newCustomerPop.wxss"],[2,"./pages/train/common/repeatCss/indexFanxianRobshare.wxss"],[2,"./pages/train/robshare/lostUserPop/lostUserPop.wxss"],[2,"./pages/train/common/components/favoriteModal/favoriteModal.wxss"],[2,"./pages/train/common/components/StudentCard/studentcard.wxss"],[2,"./pages/train/common/iconfont.wxss"],[2,"./pages/train/common/components/robCouponPop/robCouponPop.wxss"],[2,"./pages/train/common/components/NewCustomerRight/newCustomerPop.wxss"],[2,"./pages/train/common/repeatCss/indexFanxianRobshare.wxss"],".",[1],"pop-lost-sec{align-items:center;background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/hb-di2.png)no-repeat;background-size:cover;display:flex;flex-direction:column;height:",[0,750],";left:50%;position:fixed;top:43%;transform:translate(-50%,-50%);width:",[0,644],";z-index:998}\n.",[1],"pop-lost-sec .",[1],"ifont-closed{bottom:",[0,-270],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-lost-sec .",[1],"title{align-items:center;display:flex;margin-bottom:",[0,22],";margin-top:",[0,4],"}\n.",[1],"pop-lost-sec .",[1],"title wx-text{color:#ff5210;font-family:AlibabaPuHuiTi-Medium;font-size:",[0,36],";font-weight:500;padding-right:",[0,8],"}\n.",[1],"pop-lost-sec .",[1],"subtitle{color:#ff8a5d;font-family:AlibabaPuHuiTi-Medium;font-size:",[0,24],";font-weight:500;margin-bottom:",[0,16],"}\n.",[1],"pop-lost-sec .",[1],"hidden{visibility:hidden}\n.",[1],"pop-lost-sec .",[1],"pop-botm{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/hb-qian.png)no-repeat;background-size:cover;bottom:",[0,-138],";height:",[0,348],";position:absolute;width:100%}\n.",[1],"pop-lost-sec .",[1],"pop-botm wx-button{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/button@3x.png)no-repeat;background-size:contain;color:#a72f18;font-family:PingFangSC-Semibold;font-size:",[0,36],";font-weight:600;height:",[0,302],";left:50%;padding-top:",[0,72],";position:absolute;text-shadow:0 5px 6px 0 rgba(141,63,17,.17);top:63%;transform:translate(-50%,-50%);width:100%}\n.",[1],"pop-lost-sec .",[1],"pop-botm .",[1],"tips{bottom:",[0,42],";color:hsla(0,0%,100%,.7);font-size:",[0,24],";left:50%;position:absolute;text-align:center;transform:translate(-50%,0);width:100%}\n.",[1],"pop-lost-sec .",[1],"coupon-container{align-items:center;background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/6yue/liushi/quan-da.png)no-repeat;background-size:contain;display:flex;height:",[0,150],";margin-bottom:",[0,8],";position:relative;width:",[0,532],"}\n.",[1],"pop-lost-sec .",[1],"coupon-list{height:",[0,600],";overflow-y:auto;padding-bottom:",[0,150],"}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"receive-tag{background:#ff8a3c;border-radius:0 ",[0,20]," 0 ",[0,20],";color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,20],";font-weight:600;padding:",[0,2]," ",[0,20],";position:absolute;right:0;top:0}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-left .",[1],"tag{background:#ffaf76;border-radius:",[0,12]," 0 ",[0,12]," 0;color:#fff;font-family:AlibabaPuHuiTi_2_65_Medium;font-size:",[0,18],";font-weight:500;padding:",[0,2]," ",[0,8],";position:absolute;right:",[0,6],";top:",[0,8],"}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-left{align-items:baseline;color:#ff5210;display:inline-flex;font-family:PingFangSC-Semibold;font-size:",[0,24],";font-weight:600;justify-content:center;position:relative;width:32%}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-left .",[1],"num{font-size:",[0,60],"}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-right{padding-left:",[0,32],"}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-right .",[1],"coupon-title{color:#ff5210;font-family:PingFangSC-Medium;font-size:",[0,28],";font-weight:500}\n.",[1],"pop-lost-sec .",[1],"coupon-container .",[1],"coupon-right .",[1],"coupon-desc{color:#f60;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400}\n.",[1],"coin-decoration{pointer-events:none;position:fixed;top:19%;z-index:2000}\n.",[1],"backmask{background:rgba(0,0,0,.8);bottom:0;left:0;opacity:0;position:fixed;right:0;top:0;transition:all .5s;visibility:hidden;z-index:960}\n.",[1],"backmask.",[1],"active{opacity:1;visibility:visible}\n.",[1],"pop-lost-sec .",[1],"assist-info{align-items:center;display:flex;flex-direction:column;justify-content:center;position:absolute;top:-20px;transform:translateY(-100%);width:300px}\n.",[1],"pop-lost-sec .",[1],"assist-info wx-image{height:26px!important;margin-bottom:4px}\n.",[1],"pop-lost-sec .",[1],"assist-info wx-text{color:#ccc;font-family:PingFangSC-Medium;font-size:14px;font-weight:500;letter-spacing:-.09px;line-height:20px}\n",[2,"./pages/train/common/numberFont.wxss"],"body{background:#fff}\n.",[1],"fr{float:right}\nwx-button::after{border:0}\n.",[1],"fixbg{left:0;position:fixed;right:0;top:0}\n.",[1],"jiasu-top-box .",[1],"jifen-rule{width:",[0,64],"}\n.",[1],"jiasu-top-box .",[1],"jifen-link,.",[1],"jiasu-top-box .",[1],"jifen-rule{background:rgba(41,66,229,.64);border-radius:",[0,200]," 0 0 ",[0,200],";box-sizing:border-box;color:#fff;font-size:",[0,22],";height:",[0,38],";line-height:",[0,38],";padding-left:",[0,6],";position:absolute;right:0;text-align:center;top:",[0,38],"}\n.",[1],"jiasu-top-box .",[1],"jifen-link{width:",[0,108],"}\n.",[1],"preFeat .",[1],"jiasu-top-box{background-size:100% 100%;min-height:",[0,336],";position:relative}\n.",[1],"preFeat .",[1],"jiasu-top-box .",[1],"top-img{display:block;width:100%}\n.",[1],"preFeat .",[1],"jiasu-slogan{background:url(https://images3.c-ctrip.com/train/2024/zengzhang/4yue/4renzhuli/slogan6-1.png) no-repeat;background-size:",[0,400]," auto;bottom:",[0,330],";left:",[0,158],";position:absolute}\n.",[1],"preFeat .",[1],"jiasu-slogan.",[1],"help{background-position:0 0;height:",[0,44],";width:",[0,400],"}\n.",[1],"preFeat .",[1],"jiasu-slogan.",[1],"suc{background-position:0 ",[0,-50],";height:",[0,44],";width:",[0,382],"}\n.",[1],"preFeat .",[1],"jiasu-slogan.",[1],"finish{background-position:0 ",[0,-100],";height:",[0,44],";width:",[0,338],"}\n.",[1],"preFeat .",[1],"jiasu-slogan.",[1],"finish-4p{background-position:0 ",[0,-150],";height:",[0,44],";width:",[0,400],"}\n.",[1],"preFeat .",[1],"jiasu-tick{bottom:",[0,140],";box-sizing:border-box;height:",[0,180],";left:50%;margin-left:",[0,-240],";padding:",[0,75]," 0 0 ",[0,40],";position:absolute;width:",[0,480],";z-index:10}\n.",[1],"preFeat .",[1],"jiasu-tick wx-view{color:rgba(6,40,85,.24);font-size:",[0,32],";margin-top:",[0,30],"}\n.",[1],"preFeat .",[1],"jiasu-tick .",[1],"l{margin:",[0,10]," 0}\n.",[1],"preFeat .",[1],"jiasu-tick .",[1],"city{color:rgba(6,40,85,.5);font-size:",[0,32],";font-weight:600;margin:0 ",[0,24],";position:relative}\n.",[1],"jiasu-tick .",[1],"city::after,.",[1],"preFeat .",[1],"jiasu-tick .",[1],"city::before{border-color:rgba(6,40,85,.24);border-style:solid;content:\x22\x22;height:",[0,20],";position:absolute;width:",[0,7],"}\n.",[1],"preFeat .",[1],"jiasu-tick .",[1],"city::before{border-width:",[0,4]," 0 0 ",[0,4],";left:",[0,-15],";top:0}\n.",[1],"preFeat .",[1],"jiasu-tick .",[1],"city::after{border-width:0 ",[0,4]," ",[0,4]," 0;bottom:0;right:",[0,-15],"}\n.",[1],"preFeat .",[1],"jiasu-tag{background:-webkit-linear-gradient(-45deg,#f77668,#ed4137);border-radius:",[0,20]," ",[0,20]," ",[0,20]," 0;color:#fff!important;font-size:",[0,20],";height:",[0,40],";line-height:",[0,40],";padding:0 ",[0,10],";position:absolute;right:",[0,38],";top:",[0,-8],"}\n.",[1],"preFeat .",[1],"cashback-tag{background:url(https://images3.c-ctrip.com/train/applets/8.17/ic_tag@3x.png) no-repeat;background-size:100% 100%;box-sizing:border-box;color:#fff;font-size:",[0,22],";height:",[0,56],";line-height:",[0,44],";padding-left:",[0,30],";position:absolute;right:",[0,94],";text-align:center;top:",[0,-20],";width:",[0,170],"}\n.",[1],"jiasu-status{font-size:",[0,30],";margin-top:",[0,16],";text-align:center}\n.",[1],"jiasu-status .",[1],"img-lightning{display:inline-block;height:",[0,30],";margin:",[0,-4]," ",[0,4]," 0;vertical-align:middle;width:",[0,24],"}\n.",[1],"jiasu-bao-box{border:1px dashed #ccc;margin:",[0,30]," ",[0,70],";padding:",[0,30]," ",[0,35]," ",[0,25],"}\n.",[1],"jiasu-bao-box .",[1],"item{font-size:",[0,32],";line-height:",[0,40],"}\n.",[1],"jiasu-bao-box .",[1],"item .",[1],"ico-jiasubao{display:inline-block;height:",[0,38],";margin:",[0,-4]," ",[0,16]," 0 0;vertical-align:middle;width:",[0,38],"}\n.",[1],"jiasu-bao-box .",[1],"item .",[1],"fr{font-size:",[0,28],"}\n.",[1],"jiasu-bao-box .",[1],"item .",[1],"strong{color:#009fe6;font-family:Arial,Helvetica,sans-serif;font-size:",[0,44],";font-weight:600;margin-right:",[0,4],"}\n.",[1],"jiasu-bao-box .",[1],"tips{background:#ebf6fe;border-radius:4px;font-size:",[0,24],";line-height:",[0,55],";margin-top:",[0,30],";padding:0 ",[0,25],";position:relative}\n.",[1],"jiasu-bao-box .",[1],"tips wx-text{color:#3aa5f8;margin:0 ",[0,6],"}\n.",[1],"jiasu-bao-box .",[1],"tips::before{border:",[0,12]," dashed transparent;border-bottom:",[0,12]," solid #ebf6fe;content:\x22\x22;height:0;left:",[0,90],";line-height:0px;position:absolute;top:-12px;width:0}\n.",[1],"jiasu-btn-box{margin-top:",[0,40],";position:relative;z-index:10}\n.",[1],"jiasu-btn-box .",[1],"txt{color:#999;font-size:",[0,24],"}\n.",[1],"jiasu-btn-box .",[1],"btn-go,.",[1],"jiasu-btn-box .",[1],"c{border-radius:",[0,104],";color:#fff;font-size:",[0,40],";font-weight:600;height:",[0,104],";line-height:",[0,104],";width:100%}\n.",[1],"jiasu-btn-box .",[1],"btn-go{background-repeat:no-repeat;background-size:100% ",[0,104],"}\n.",[1],"jiasu-btn-box .",[1],"btn-go wx-text{color:#fff;display:block;font-size:",[0,22],";margin-top:",[0,8],"}\n.",[1],"jiasu-btn-box .",[1],"btn-go::after{border:0}\n.",[1],"jiasu-btn-box .",[1],"btn-go_hover{position:relative}\n.",[1],"jiasu-btn-box .",[1],"btn-go_hover::before{background:rgba(0,0,0,.1);border-radius:",[0,96],";content:\x22\x22;height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"jiasu-btn-box .",[1],"btn-line{background:#fff;border:1px solid #19a0f0;border-radius:",[0,104],";box-shadow:none;font-size:",[0,40],";height:",[0,104],";line-height:",[0,104],";margin-bottom:",[0,32],"}\n.",[1],"jiasu-btn-box .",[1],"btn-line::after{border:0}\n.",[1],"jiasu-btn-box .",[1],"btn-line_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"jiasu-btn-box.",[1],"xinke{margin:",[0,80]," 0 ",[0,-96],"}\n.",[1],"jiasu-btn-box.",[1],"xinke .",[1],"jiasu-btn.",[1],"mt32{margin-top:",[0,32],";position:relative}\n.",[1],"jiasu-btn-box.",[1],"xinke .",[1],"btn-go{box-shadow:none}\n.",[1],"jiasu-list-box{border:1px dashed #ccc;box-sizing:border-box;margin:",[0,40]," ",[0,50]," ",[0,50],";padding:",[0,20]," ",[0,40]," ",[0,30],"}\n.",[1],"jiasu-list-box:last-of-type{margin-bottom:0}\n.",[1],"jiasu-list-box .",[1],"img-none{display:block;height:",[0,180],";margin:",[0,80]," auto 0;width:",[0,280],"}\n.",[1],"jiasu-list-tit{font-size:",[0,28],";margin-top:",[0,8],";text-align:center}\n.",[1],"jiasu-list-tit::after,.",[1],"jiasu-list-tit::before{background:#ccc;content:\x22\x22;display:inline-block;height:",[0,1],";margin:",[0,-4]," ",[0,20]," 0;vertical-align:middle;width:",[0,36],"}\n.",[1],"jiasu-list .",[1],"item{margin:",[0,15]," 0}\n.",[1],"jiasu-list .",[1],"item wx-view{display:inline-block;margin-right:",[0,15],";vertical-align:middle}\n.",[1],"jiasu-list .",[1],"item .",[1],"no{background:#d4d4d4;border:",[0,4]," solid #d4d4d4;border-radius:50%;box-sizing:border-box;color:#fff;font-size:",[0,20],";height:",[0,32],";line-height:",[0,26],";text-align:center;width:",[0,32],"}\n.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no1::before,.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no2::before,.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no3::before{content:\x22\x22;height:",[0,16],";left:50%;margin-left:",[0,-3],";position:absolute;top:",[0,-12],";width:",[0,6],";z-index:-1}\n.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no1{background:#e8b13f;border-color:#ffe4ab;position:relative}\n.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no1::before{background:#ffe9e5;-webkit-box-shadow:",[0,6]," 0 0 #f95e3f,",[0,-6]," 0 0 #f95e3f;box-shadow:",[0,6]," 0 0 #f95e3f,",[0,-6]," 0 0 #f95e3f}\n.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no2{background:#cacaca;border-color:#e2e1df;position:relative}\n.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no2::before{background:#d2defc;-webkit-box-shadow:",[0,6]," 0 0 #87a4ed,",[0,-6]," 0 0 #87a4ed;box-shadow:",[0,6]," 0 0 #87a4ed,",[0,-6]," 0 0 #87a4ed}\n.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no3{background:#a17d7d;border-color:#b49193;position:relative}\n.",[1],"jiasu-list .",[1],"item .",[1],"no.",[1],"no3::before{background:#f6ffe2;-webkit-box-shadow:",[0,6]," 0 0 #9fd225,",[0,-6]," 0 0 #9fd225;box-shadow:",[0,6]," 0 0 #9fd225,",[0,-6]," 0 0 #9fd225}\n.",[1],"jiasu-list .",[1],"item .",[1],"name{font-size:",[0,26],";max-width:",[0,140],";overflow:hidden;text-overflow:ellipsis;white-space:nowrap}\n.",[1],"jiasu-list .",[1],"item .",[1],"tag,.",[1],"jiasu-list .",[1],"item .",[1],"tag-sup{border-radius:",[0,15],";color:#fff;font-size:",[0,20],";line-height:",[0,30],";margin:1px ",[0,10]," 0 0;padding:0 ",[0,10],";position:relative}\n.",[1],"jiasu-list .",[1],"item .",[1],"tag{background:#ffb351}\n.",[1],"jiasu-list .",[1],"item .",[1],"tag-sup{background:-webkit-linear-gradient(left,#fa8655,#f4647c)}\n.",[1],"jiasu-list .",[1],"item .",[1],"fr{font-size:",[0,24],";margin-right:0;margin-top:",[0,8],"}\n.",[1],"jiasu-list .",[1],"item .",[1],"fr wx-text{color:#009fe6;font-size:",[0,26],";margin-right:",[0,8],"}\n.",[1],"jiasu-list .",[1],"item .",[1],"fr.",[1],"sup,.",[1],"jiasu-list .",[1],"item .",[1],"fr.",[1],"sup wx-text{color:#f4647c}\n.",[1],"jiasu-list-more{height:",[0,44],";position:relative;text-align:center}\n.",[1],"jiasu-list-more::after{border-bottom:",[0,2]," solid #3aa5f8;border-left:",[0,2]," solid #3aa5f8;content:\x22\x22;display:inline-block;height:",[0,16],";margin-top:",[0,-10],";transform:rotate(-45deg);-webkit-transform:rotate(-45deg);vertical-align:middle;width:",[0,16],"}\n.",[1],"jiasu-mask{background:rgba(0,0,0,.7);border-radius:0;bottom:0;height:100%;left:0;position:fixed;right:0;top:0;width:100%;z-index:960}\n.",[1],"jiasu-mask.",[1],"canClick{pointer-events:none}\n.",[1],"jiasu-pop-box{height:",[0,720],";left:50%;position:fixed;top:50%;transform:translate(-50%,-52%);width:",[0,750],";z-index:1000}\n.",[1],"fuxing-halo-shadow{animation:bloom 1.2s linear .9s forwards;background:url(\x22https://images3.c-ctrip.com/train/2021/xiaochengxu/8.35/dh-yuanhuan.png\x22) no-repeat;background-size:100% 100%;height:",[0,750],";left:0;opacity:0;pointer-events:none;position:fixed;top:0;width:100%;z-index:1000}\n.",[1],"jiasu-pop-box .",[1],"img-bg{height:",[0,720],";left:0;position:absolute;top:0;width:",[0,750],"}\n.",[1],"jiasu-pop-box .",[1],"img-bg.",[1],"btn{height:",[0,866],"}\n.",[1],"jiasu-pop-box .",[1],"img-bg.",[1],"nobtn{height:",[0,830],"}\n.",[1],"jiasu-pop-box .",[1],"btn.",[1],"yellow{background:url(https://images3.c-ctrip.com/train/dulujie/bt-1.png) no-repeat;background-size:100% 100%;height:",[0,196],";position:absolute;top:",[0,560],";width:100%}\n.",[1],"jiasu-pop-box .",[1],"received-text{align-items:center;color:#fff;display:flex;font-size:",[0,28],";font-weight:600;left:50%;position:absolute;top:",[0,620],";transform:translateX(-50%)}\n.",[1],"jiasu-pop-box .",[1],"ifont-arr{font-size:",[0,20],";margin-left:",[0,6],"}\n.",[1],"jiasu-pop-box .",[1],"ifont-closed{bottom:",[0,-144],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"jiasu-pop-hd .",[1],"img-poptop{display:block;height:",[0,270],";width:",[0,570],"}\n.",[1],"jiasu-pop-bd{height:",[0,400],";margin:",[0,236]," auto 0;position:relative;width:",[0,580],";z-index:2}\n.",[1],"jiasu-tunetable-block{box-sizing:border-box;height:",[0,342],";margin:0 auto;padding:",[0,54]," ",[0,60]," ",[0,70],";position:relative;text-align:center;width:",[0,562],"}\n.",[1],"jiasu-tunetable-block .",[1],"img-choujiang{height:",[0,342],";left:0;position:absolute;top:0;width:",[0,562],"}\n.",[1],"jiasu-tunetable-block .",[1],"item{box-sizing:border-box;float:left;font-size:",[0,24],";height:",[0,104],";margin:0 ",[0,4]," ",[0,4]," 0;padding-top:",[0,10],";position:relative;width:",[0,144],";z-index:3}\n.",[1],"jiasu-tunetable-block .",[1],"item:nth-child(3n){margin-right:0}\n.",[1],"jiasu-tunetable-block .",[1],"img-item{height:",[0,104],";left:0;position:absolute;top:0;width:",[0,144],";z-index:-1}\n.",[1],"jiasu-tunetable-block .",[1],"item .",[1],"tit{font-family:Arial,Helvetica,sans-serif;font-size:",[0,36],";font-weight:600}\n.",[1],"jiasu-tunetable-block .",[1],"item .",[1],"strong{font-size:",[0,40],"}\n.",[1],"jiasu-tunetable-block .",[1],"item .",[1],"txt{margin-top:",[0,-5],"}\n.",[1],"jiasu-tunetable-block .",[1],"item.",[1],"cur{position:relative}\n.",[1],"jiasu-tunetable-block .",[1],"item.",[1],"cur::after{background:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-though.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,104],";left:0;position:absolute;top:0;width:",[0,144],";z-index:2}\n.",[1],"jiasu-tunetable-block .",[1],"item.",[1],"cur.",[1],"end{background:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-cur.png) no-repeat;background-size:cover;color:#fff!important}\n.",[1],"jiasu-tunetable-block .",[1],"item.",[1],"cur.",[1],"end .",[1],"img-item,.",[1],"jiasu-tunetable-block .",[1],"item.",[1],"cur.",[1],"end::after{display:none}\n.",[1],"jiasu-tunetable-block-vip{box-sizing:border-box;height:",[0,342],";margin:0 auto;padding:",[0,54]," ",[0,60]," ",[0,70],";position:relative;text-align:center;width:",[0,562],"}\n.",[1],"jiasu-tunetable-block-vip .",[1],"img-choujiang{height:",[0,342],";left:0;position:absolute;top:0;width:",[0,562],"}\n.",[1],"jiasu-tunetable-block-vip .",[1],"img-item{height:",[0,104],";left:0;position:absolute;top:0;width:",[0,144],";z-index:-1}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item{box-sizing:border-box;float:left;font-size:",[0,24],";height:",[0,104],";margin:0 ",[0,4]," ",[0,4]," 0;position:relative;width:",[0,144],";z-index:3}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"cur::after{background:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-though.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,104],";left:0;position:absolute;top:0;width:",[0,144],";z-index:2}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item:nth-child(3n){margin-right:0}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item .",[1],"overturn-item{-webkit-backface-visibility:hidden;border-radius:",[0,4],";box-sizing:border-box;height:100%;left:0;overflow:hidden;padding-top:",[0,10],";position:absolute;top:0;-webkit-transform-style:preserve-3d;width:100%}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"cur.",[1],"active.",[1],"end{color:#fff!important}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"cur.",[1],"active.",[1],"end .",[1],"img-item,.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"cur.",[1],"active.",[1],"end::after{display:none}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"cur.",[1],"active.",[1],"end .",[1],"overturn-item{background:url(http://pic.c-ctrip.com/train/wechat/robshare/pop-jiasu-choujiang-vip.png) no-repeat;background-size:cover;-webkit-transition:transform .8s ease-in-out}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item .",[1],"tit{font-size:",[0,32],";font-weight:600}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item .",[1],"strong{font-size:",[0,36],"}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item .",[1],"txt{margin-top:",[0,-5],"}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"overturn .",[1],"overturn-item:first-child{-webkit-transform:rotateY(0);z-index:2}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"overturn .",[1],"overturn-item:last-child{-webkit-transform:rotateY(180deg);z-index:1}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"overturn.",[1],"active .",[1],"overturn-item:first-child{-webkit-transform:rotateY(-180deg)}\n.",[1],"jiasu-tunetable-block-vip .",[1],"item.",[1],"overturn.",[1],"active .",[1],"overturn-item:last-child{-webkit-transform:rotateY(0)}\n.",[1],"jiasu-tunetxt{color:#fff;font-size:",[0,28],";height:",[0,40],";text-align:center}\n.",[1],"jiasu-tunetxt wx-text{color:#ffe28d;margin:0 ",[0,6],"}\n.",[1],"jiasu-tunetxt wx-text.",[1],"tgold{color:#d39c4c}\n.",[1],"beam{animation:move .5s linear 4s forwards;background:url(\x22https://images3.c-ctrip.com/train/2021/xiaochengxu/8.35/dh-guangshu.png\x22) no-repeat;background-size:100% 100%;height:",[0,186],";left:-100%;position:absolute;top:",[0,170],";width:",[0,750],";z-index:1}\n.",[1],"jiasu-btn-box .",[1],"btn-cancel{background:#fff;border:1px solid #19a0f0;box-shadow:none;color:#19a0f0;margin-top:",[0,24],"}\n.",[1],"jiasu-btn-box .",[1],"btn-cancel_hover{background:rgba(0,0,0,.1)}\n.",[1],"pop-foot-friend{background:#fff;bottom:0;left:0;overflow:hidden;position:fixed;right:0;text-align:center;z-index:1000}\n.",[1],"pop-foot-friend .",[1],"tit{font-size:",[0,32],";margin:1rem 0}\n.",[1],"pop-foot-friend .",[1],"share-box{display:-webkit-box;display:-webkit-flex;display:flex;margin:1.5rem .75rem 1.1rem}\n.",[1],"pop-foot-friend .",[1],"share-box .",[1],"item{-webkit-box-flex:1;-webkit-flex:1;flex:1}\n.",[1],"pop-foot-friend .",[1],"share-box .",[1],"icon{background:url(http://images3.c-ctrip.com/train/wechat/jiasu/share-friend.png) no-repeat;background-size:",[0,280]," ",[0,80],";display:block;height:",[0,80],";margin:0 auto ",[0,23],";width:",[0,80],"}\n.",[1],"pop-foot-friend .",[1],"share-box .",[1],"icon-circle{background-position:0 0}\n.",[1],"pop-foot-friend .",[1],"share-box .",[1],"icon-wechart{background-position:",[0,-100]," 0}\n.",[1],"pop-foot-friend .",[1],"share-box .",[1],"icon-qrcode{background-position:",[0,-200]," 0}\n.",[1],"pop-foot-friend .",[1],"share-box wx-text{font-size:",[0,24],"}\n.",[1],"pop-foot-friend .",[1],"btn-cancel{background:#fff;border-radius:0;color:#19a0f0}\n.",[1],"pop-foot-friend .",[1],"btn-cancel::after{border-radius:0;border-width:",[0,1]," 0 0}\n.",[1],"pop-foot-friend .",[1],"btn-cancel_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"jiasu-post{height:",[0,682],";margin-bottom:",[0,20],";width:",[0,570],"}\n.",[1],"btn-post{background:#19a0f0}\n.",[1],"btn-share{height:",[0,80],";opacity:0;position:absolute;width:",[0,80],"}\n.",[1],"jiasu-btn-line{position:relative}\n.",[1],"qp-white.",[1],"finish .",[1],"done,.",[1],"qp-white.",[1],"finish .",[1],"suc{display:block;padding-bottom:",[0,30],"}\n.",[1],"jiasu-btn-line .",[1],"btn-go{background-repeat:no-repeat;background-size:100% ",[0,104],";border-radius:",[0,104],";color:#fff;font-size:",[0,40],";font-weight:600;height:",[0,104],";line-height:",[0,104],";width:100%}\n.",[1],"jiasu-btn .",[1],"btn-go.",[1],"minsu-task-btn{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,40],";font-weight:600}\n.",[1],"jiasu-btn .",[1],"tag-jifen{border-radius:",[0,36]," ",[0,36]," ",[0,36]," 0;line-height:",[0,32],";padding:0 ",[0,12],";top:",[0,-20],"}\n.",[1],"jiasu-btn .",[1],"minsu-task-btn-tag,.",[1],"jiasu-btn .",[1],"tag-jifen{background:linear-gradient(-90deg,#f70,#ffa50a);color:#fff;font-size:",[0,20],";position:absolute;right:0}\n.",[1],"jiasu-btn .",[1],"minsu-task-btn-tag{border-radius:14px 18px 18px 0;content:\x22 \x22;font-family:PingFangSC-Medium;font-weight:500;line-height:",[0,28],";padding:",[0,4]," ",[0,12],";transform:translateY(-50%);z-index:1}\n.",[1],"red-book-btn-box{margin-top:",[0,20],"}\n.",[1],"redBook-rec-btn-tag{top:",[0,14],"}\n.",[1],"jiasu-btn .",[1],"redbook-task-btn{font-size:",[0,34],";font-weight:500;line-height:",[0,80],"}\n.",[1],"jiasu-btn .",[1],"redbook-task-btn .",[1],"redbook-task-btn-tag{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;height:",[0,30],";line-height:",[0,0],";margin-top:",[0,-2],"}\n.",[1],"jiasu-btn-line .",[1],"btn-line-go{background:#fff;border:1px solid #19a0f0;border-radius:",[0,70],";color:#40a8f9;font-size:",[0,40],";font-weight:600;height:",[0,104],";line-height:1;margin-top:",[0,20],";padding:",[0,18]," 0;width:100%}\n.",[1],"jiasu-btn-line .",[1],"btn-line-go wx-text{display:block;font-size:",[0,22],";font-weight:400;margin-top:",[0,8],"}\n.",[1],"jiasu-btn-line .",[1],"tag-date{background:#ed4b57;border-radius:",[0,46]," ",[0,46]," ",[0,46]," 0;color:#fff;font-size:",[0,24],";height:",[0,46],";line-height:",[0,48],";padding:0 ",[0,25],";position:absolute;right:",[0,-40],";top:",[0,-22],"}\n.",[1],"jiasu-btn-line .",[1],"tag-coupon{background:#fff68f;border-radius:",[0,36]," ",[0,36]," ",[0,36]," 0;color:#be7240;font-size:",[0,20],";height:",[0,36],";line-height:",[0,36],";padding:0 ",[0,20],";position:absolute;right:",[0,-40],";top:",[0,-22],"}\n.",[1],"btn-go-big{background-repeat:no-repeat;background-size:100% ",[0,104],";border-radius:",[0,104],";color:#fff;font-size:",[0,40],";font-weight:600;height:",[0,104],";line-height:1;margin-top:",[0,0],";padding:",[0,18]," 0;width:100%}\n.",[1],"btn-go-big::after{border:0}\n.",[1],"btn-go-big wx-text{color:#fff;display:block;font-size:",[0,24],";font-weight:400;margin-top:",[0,10],"}\n.",[1],"jiasu-btn-box wx-button + wx-button,.",[1],"jiasu-btn-line wx-button + wx-button{margin-top:",[0,24],"}\n.",[1],"qp-white{background:#fff;border-radius:6px;box-shadow:0 ",[0,4]," ",[0,32]," rgba(6,34,130,.12);box-sizing:border-box;margin:",[0,-90]," auto 0;padding:",[0,32],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"qp-hd{align-items:center;display:flex;flex-flow:row wrap;margin-top:",[0,32],"}\n.",[1],"qp-white .",[1],"tit{font-size:",[0,32],";font-weight:600;line-height:",[0,32],"}\n.",[1],"qp-white .",[1],"txt{color:#999;flex:1;font-size:",[0,24],";text-align:right}\n.",[1],"qp-white .",[1],"txt .",[1],"torage{color:#ff6913;font-weight:600}\n.",[1],"qp-white .",[1],"txt-warn{color:#ff1313;font-size:",[0,24],";padding-top:",[0,20],";width:100%}\n.",[1],"qp-white .",[1],"btn-help{background:transparent;border:",[0,1]," solid #19a0f0;border-radius:",[0,54],";color:#19a0f0;float:right;font-size:",[0,26],";font-weight:400;height:",[0,54],";line-height:",[0,54],";padding:0;width:",[0,152],"}\n.",[1],"qp-white .",[1],"btn-help::after{border:0}\n.",[1],"qp-white .",[1],"btn-help_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"qp-white.",[1],"finish{font-size:",[0,30],";font-weight:600;padding-top:",[0,80],";text-align:center}\n.",[1],"qp-white.",[1],"finish .",[1],"suc{position:relative}\n.",[1],"qp-white.",[1],"finish .",[1],"suc::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/jiasu-suc.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,76],";left:50%;position:absolute;top:",[0,-54],";transform:translateX(-50%);width:",[0,616],"}\n.",[1],"qp-speed-stage{display:-webkit-box;display:-webkit-flex;display:flex;margin-top:",[0,40],"}\n.",[1],"qp-speed-stage .",[1],"item{-webkit-box-flex:2;color:#333;-webkit-flex:2;flex:2;font-size:",[0,24],";text-align:center}\n.",[1],"qp-speed-stage .",[1],"item:first-child{-webkit-box-flex:1;-webkit-flex:1;flex:1;text-align:left}\n.",[1],"qp-speed-stage .",[1],"item:last-child{-webkit-box-flex:1;-webkit-flex:1;flex:1;position:relative;text-align:right}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current{color:#fff;font-weight:600;position:relative}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current:first-child{margin:0 ",[0,20]," 0 ",[0,-20],";text-align:center}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current:last-child{line-height:",[0,36],";margin:0 ",[0,-20]," 0 ",[0,20],";text-align:center}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/speed-stage-cur.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,48],";left:50%;position:absolute;top:-1px;transform:translateX(-50%);width:",[0,72],";z-index:-1}\n.",[1],"qp-speed-stage .",[1],"item .",[1],"icon-vip{background-position:",[0,-160]," ",[0,-60],";position:absolute;right:",[0,6],";top:",[0,-30],"}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current .",[1],"icon-vip{background-position:",[0,-160]," ",[0,-90],"}\n.",[1],"qp-speed-line{background:-webkit-linear-gradient(top,#edf0f2,#f7f9fa);border-radius:",[0,20],";height:",[0,20],";margin-top:",[0,24],";overflow:hidden}\n.",[1],"qp-speed-line .",[1],"item{background:-webkit-linear-gradient(left,#00a7fa,#0076f5);border-radius:",[0,2]," ",[0,20]," ",[0,20]," ",[0,2],";float:left;height:",[0,20],";position:relative}\n.",[1],"qp-speed-line-chunyun{overflow:visible}\n.",[1],"qp-speed-line-chunyun .",[1],"item{border-radius:",[0,20],"}\n.",[1],"qp-speed-txt{color:#999;font-size:",[0,24],";margin-top:",[0,25],"}\n.",[1],"qp-speed-txt .",[1],"torage{color:#ff6913}\n.",[1],"jiasu-pop-bd .",[1],"btn-blue{background:-webkit-linear-gradient(left,#19a0f0,#46aeff);background:linear-gradient(left,#19a0f0,#46aeff);border-radius:",[0,90],";color:#fff;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";width:",[0,494],"}\n.",[1],"jiasu-pop-bd .",[1],"btn-blue_hover{opacity:.8}\n.",[1],"jiasu-pop-bd .",[1],"btn-line{background:#fff;border:1px solid #19a0f0;border-radius:",[0,90],";box-shadow:none;color:#19a0f0;font-size:",[0,32],";height:",[0,90],";line-height:",[0,90],";margin-top:",[0,20],";width:",[0,494],"}\n.",[1],"jiasu-pop-bd .",[1],"btn-line_hover::after{background:rgba(0,0,0,.1);border-radius:",[0,90],"}\n.",[1],"speed-tit{font-size:",[0,28],";margin-top:",[0,8],";text-align:center}\n.",[1],"speed-tit::after,.",[1],"speed-tit::before{background:#c1c1c1;content:\x22\x22;display:inline-block;height:",[0,2],";margin:",[0,-2]," ",[0,20]," 0;vertical-align:middle;width:",[0,25],"}\n.",[1],"speed-info{font-size:",[0,24],";margin:",[0,15]," 0}\n.",[1],"speed-info wx-view{line-height:",[0,45],"}\n.",[1],"rule-box{background:#fff;border-radius:6px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;margin:",[0,24]," auto ",[0,40],";padding:",[0,32],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"rule-box .",[1],"tit{font-size:",[0,28],";font-weight:600;line-height:",[0,36],";margin-bottom:",[0,36],"}\n.",[1],"rule-box .",[1],"item{color:#333;font-size:",[0,26],";font-weight:400;line-height:",[0,44],";margin-top:",[0,12],"}\n.",[1],"jiasu-pop-bd .",[1],"btn-blue{margin-top:",[0,36],"}\n.",[1],"jiasu-adimg{border-radius:4px;height:",[0,180],";width:",[0,686],"}\n.",[1],"jiasu-summerimg{height:",[0,230],";margin:",[0,40]," ",[0,50]," ",[0,50],";width:",[0,650],"}\n.",[1],"jiasu-btn-vip{position:relative}\n.",[1],"btn-vip{background:-webkit-linear-gradient(left,#ebc382,#d29b4b);border-radius:",[0,94],";color:#fff;font-size:",[0,36],";font-weight:600;height:",[0,94],";line-height:",[0,94],"}\n.",[1],"btn-vip::after{border:0}\n.",[1],"btn-vip_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"jiasu-btn-vip .",[1],"tag-vip{background:#fff;border:1px solid #d39c4c;border-radius:",[0,36]," ",[0,36]," ",[0,36]," 0;color:#d39c4c;font-size:",[0,20],";line-height:",[0,32],";padding:0 ",[0,12],";position:absolute;right:",[0,-16],";top:",[0,-20],"}\n.",[1],"fixed-collect{-webkit-animation:rock 2s linear .15s infinite;background:url(https://images3.c-ctrip.com/train/wechat/jiasu/fixed-collect2.png) no-repeat;background-size:cover;bottom:",[0,230],";height:",[0,174],";position:fixed;right:",[0,16],";width:",[0,154],";z-index:959}\n.",[1],"subscribe-box{align-items:center;background:url(https://images3.c-ctrip.com/train/2021/xiaochengxu/8.37.4/xiaoxidingyue/xiaoxi_bar_image@3x.png) no-repeat;bottom:0;box-shadow:0 0 20px rgba(0,0,0,.07);display:flex;height:",[0,128],";position:fixed;width:100%;z-index:10}\n.",[1],"subscribe-box .",[1],"ifont-closed-line{color:#999;font-size:",[0,18],";left:",[0,20],";padding:",[0,12],";position:absolute;top:50%;transform:translateY(-50%)}\n.",[1],"subscribe-box .",[1],"subs-icon{height:",[0,76],";margin-left:",[0,60],";width:",[0,76],"}\n.",[1],"subscribe-box .",[1],"cont{flex:1;margin-left:",[0,8],"}\n.",[1],"subscribe-box .",[1],"cont .",[1],"tit{color:#333;font-size:",[0,32],";line-height:",[0,36],"}\n.",[1],"subscribe-box .",[1],"cont .",[1],"txt{color:#999;font-size:",[0,24],";line-height:",[0,30],";margin-top:",[0,4],"}\n.",[1],"subscribe-box .",[1],"subs-btn{background:#0086f6;border:4px;color:#fff;font-size:",[0,24],";height:",[0,60],";line-height:",[0,60],";margin-right:",[0,24],";padding:0;text-align:center;width:",[0,132],"}\n.",[1],"subscribe-box .",[1],"icon-closed{height:",[0,16],";position:absolute;right:",[0,8],";top:",[0,10],";transform:translateX(-50%) scale(1.8);transform-origin:center;width:",[0,16],";z-index:10}\n.",[1],"subscribe-box .",[1],"icon-closed::after,.",[1],"subscribe-box .",[1],"icon-closed::before{background:#ccc;content:\x22\x22;height:",[0,2],";left:50%;margin:",[0,-1]," 0 0 ",[0,-11],";position:absolute;top:50%;width:",[0,22],"}\n.",[1],"subscribe-box .",[1],"icon-closed::before{transform:rotate(45deg)}\n.",[1],"subscribe-box .",[1],"icon-closed::after{transform:rotate(-45deg)}\n@-webkit-keyframes rock{10%{transform:rotate(15deg)}\n20%{transform:rotate(-10deg)}\n30%{transform:rotate(5deg)}\n40%{transform:rotate(-5deg)}\n100%,50%{transform:rotate(0deg)}\n}.",[1],"pop-mid{bottom:0;display:table;height:100%;left:0;position:fixed;right:0;top:0;width:100%;z-index:1000}\n.",[1],"pop-mid-box{display:table-cell;vertical-align:middle}\n.",[1],"pop-mid-bd{background:#fff;border-radius:",[0,12],";margin:0 ",[0,50],";position:relative}\n.",[1],"jiasu-fanbei-suc{animation:stretch .6s ease-in-out forwards;position:relative;z-index:3}\n.",[1],"jiasu-fanbei-suc .",[1],"img-vip{height:",[0,204],";margin-top:",[0,18],";width:",[0,422],"}\n.",[1],"loading-box{background:#efefef;bottom:0;left:0;position:fixed;right:0;top:0;z-index:10000}\n.",[1],"loading-gif{background:url(https://images3.c-ctrip.com/train/wxapp/loading.gif) no-repeat;background-size:cover}\n.",[1],"loading-circle,.",[1],"loading-gif{height:",[0,116],";left:50%;margin:",[0,-58]," 0 0 ",[0,-58],";position:absolute;top:50%;width:",[0,116],"}\n.",[1],"loading-circle{-webkit-animation:circle 1s ease-in-out 0s infinite;animation:circle 1s ease-in-out 0s infinite;background:url(https://images3.c-ctrip.com/train/wxapp/loading.png) no-repeat;background-size:",[0,170]," ",[0,116],"}\n.",[1],"loading-light{-webkit-animation:light 1s ease-in-out 0s infinite;animation:light 1s ease-in-out 0s infinite;background:url(https://images3.c-ctrip.com/train/wxapp/loading.png) no-repeat ",[0,-120]," 0;background-size:",[0,170]," ",[0,116],";height:",[0,60],";left:50%;margin:",[0,-30]," 0 0 ",[0,-25],";position:absolute;top:50%;width:",[0,50],"}\n@-webkit-keyframes circle{0%{opacity:1;-webkit-transform:rotate(0deg)}\n100%{opacity:0;-webkit-transform:rotate(-1turn)}\n}@keyframes circle{0%{opacity:1;transform:rotate(0deg)}\n100%{opacity:0;transform:rotate(-1turn)}\n}@-webkit-keyframes light{0%{-webkit-transform:scale(.85)}\n50%{opacity:1;-webkit-transform:scale(1.05)}\n75%{-webkit-transform:scale(1)}\n100%{opacity:0;-webkit-transform:scale(1)}\n}@keyframes light{0%{transform:scale(.85)}\n50%{opacity:1;transform:scale(1.05)}\n75%{transform:scale(1)}\n100%{opacity:0;transform:scale(1)}\n}.",[1],"jiaus-friend{background:#fff;border-radius:4px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;height:",[0,206],";margin:",[0,24]," auto 0;padding:",[0,32],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"jiaus-friend-bd{height:",[0,82],";overflow:hidden}\n.",[1],"jiaus-friend .",[1],"tit{font-size:",[0,28],";font-weight:600;line-height:",[0,36],";margin-bottom:",[0,20],"}\n.",[1],"jiaus-friend .",[1],"tit .",[1],"showall{color:#999;float:right;font-size:",[0,24],";font-weight:400}\n.",[1],"jiaus-friend .",[1],"tit .",[1],"showall::after{border-bottom:1px solid #999;border-left:1px solid #999;content:\x22\x22;display:inline-block;height:",[0,12],";margin-top:-2px;transform:rotate(-135deg);vertical-align:middle;width:",[0,12],"}\n.",[1],"jiaus-friend-bd .",[1],"item{float:left;margin-right:",[0,12],";padding-top:",[0,10],";position:relative;width:",[0,72],"}\n.",[1],"jiaus-friend-bd .",[1],"item wx-image{border-radius:",[0,72],";display:block;height:",[0,72],";width:",[0,72],"}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"first,.",[1],"jiaus-friend-bd .",[1],"item .",[1],"second,.",[1],"jiaus-friend-bd .",[1],"item .",[1],"third{background:url(https://images3.c-ctrip.com/train/wechat/robshare/icon-friend.png) no-repeat;background-size:",[0,120]," ",[0,50],";height:",[0,30],";position:absolute;right:0;top:",[0,-6],";width:",[0,36],"}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"first{background-position:0 0}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"second{background-position:",[0,-40]," 0}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"third{background-position:",[0,-80]," 0}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"num{background:url(https://images3.c-ctrip.com/train/wechat/robshare/icon-friend.png) no-repeat;background-position:0 ",[0,-32],";background-size:",[0,120]," ",[0,50],";bottom:0;height:",[0,16],";left:",[0,6],";position:absolute;width:",[0,60],"}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"num::after{background:url(https://images3.c-ctrip.com/train/wechat/robshare/icon-friend.png) no-repeat;background-size:",[0,120]," ",[0,50],";content:\x22\x22;height:",[0,16],";left:50%;position:absolute;top:",[0,-2],";transform:translateX(-50%);width:",[0,12],"}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"no1::after{background-position:",[0,-60]," ",[0,-32],"}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"no2::after{background-position:",[0,-76]," ",[0,-32],"}\n.",[1],"jiaus-friend-bd .",[1],"item .",[1],"no3::after{background-position:",[0,-92]," ",[0,-32],"}\n.",[1],"jiaus-friend-bd .",[1],"more{float:right;height:",[0,82],";position:relative;width:",[0,32],"}\n.",[1],"jiaus-friend-bd .",[1],"more::after{background:#d8d8d8;border-radius:",[0,6],";box-shadow:",[0,10]," 0 0 #d8d8d8,",[0,-10]," 0 0 #d8d8d8;content:\x22\x22;height:",[0,6],";position:absolute;right:",[0,10],";top:",[0,43],";width:",[0,6],"}\n.",[1],"pop-full{background:#fff;bottom:0;left:0;position:fixed;right:0;top:0;z-index:960}\n.",[1],"pop-friend-box{overflow-y:auto;padding:",[0,70]," ",[0,40]," ",[0,130],"}\n.",[1],"pop-friend-box::after{background:-webkit-linear-gradient(top,hsla(0,0%,100%,0),#fff 50%);bottom:0;content:\x22\x22;height:",[0,240],";left:0;position:fixed;right:0;z-index:5}\n.",[1],"pop-friend-box .",[1],"icon-closed{bottom:",[0,80],";height:",[0,38],";left:50%;position:fixed;transform:translateX(-50%) scale(1.8);transform-origin:center;width:",[0,38],";z-index:10}\n.",[1],"pop-friend-box .",[1],"icon-closed::after,.",[1],"pop-friend-box .",[1],"icon-closed::before{background:#ccc;content:\x22\x22;height:",[0,2],";left:50%;margin:",[0,-1]," 0 0 ",[0,-11],";position:absolute;top:50%;width:",[0,22],"}\n.",[1],"pop-friend-box .",[1],"icon-closed::before{transform:rotate(45deg)}\n.",[1],"pop-friend-box .",[1],"icon-closed::after{transform:rotate(-45deg)}\n.",[1],"pop-friend-box .",[1],"tit{font-size:",[0,40],";font-weight:600;margin-bottom:",[0,70],";text-align:center}\n.",[1],"pop-friend-bd .",[1],"item{display:flex;line-height:",[0,80],";margin:",[0,24]," 0 ",[0,30],"}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"num{color:#999;font-size:",[0,28],";width:",[0,54],"}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"num.",[1],"no1,.",[1],"pop-friend-bd .",[1],"item .",[1],"num.",[1],"no2,.",[1],"pop-friend-bd .",[1],"item .",[1],"num.",[1],"no3{background:url(https://pic.c-ctrip.com/train/wechat/robshare/num.png) no-repeat;background-size:",[0,68]," ",[0,28],";display:inline-block;height:",[0,28],";margin:",[0,26]," ",[0,34]," 0 0;vertical-align:middle;width:",[0,20],"}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"num.",[1],"no1{background-position:0 0}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"num.",[1],"no2{background-position:",[0,-24]," 0}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"num.",[1],"no3{background-position:",[0,-48]," 0}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar{border:2px solid #fff;border-radius:",[0,72],";height:",[0,72],";margin-right:",[0,30],";position:relative;width:",[0,72],"}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar wx-image{border-radius:",[0,72],";display:block;height:",[0,72],";width:",[0,72],"}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar .",[1],"icon-crown{background:url(https://pic.c-ctrip.com/train/wechat/robshare/icon-crown.png) no-repeat;background-size:",[0,120]," ",[0,30],";height:",[0,30],";position:absolute;right:",[0,-2],";top:",[0,-14],";width:",[0,36],";z-index:1}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar.",[1],"num1{border-color:#ffc734}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar.",[1],"num1 .",[1],"icon-crown{background-position:0 0}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar.",[1],"num2{border-color:#dae2e8}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar.",[1],"num2 .",[1],"icon-crown{background-position:",[0,-40]," 0}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar.",[1],"num3{border-color:#eb9d5a}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"avatar.",[1],"num3 .",[1],"icon-crown{background-position:",[0,-80]," 0}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"cont{flex:1}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"cont .",[1],"name{display:inline-block;font-size:",[0,32],";margin-top:-2px;max-width:",[0,200],";overflow:hidden;text-overflow:ellipsis;vertical-align:middle;white-space:nowrap}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"cont .",[1],"bestb{background:-webkit-linear-gradient(45deg,#ff703a,#e82d2d);color:#fff}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"cont .",[1],"bestb,.",[1],"pop-friend-bd .",[1],"item .",[1],"cont .",[1],"supmeb{border-radius:",[0,36],";display:inline-block;font-size:",[0,20],";font-weight:600;line-height:",[0,36],";margin:0 0 0 ",[0,8],";padding:0 ",[0,12],";vertical-align:middle}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"cont .",[1],"supmeb{background:-webkit-linear-gradient(45deg,#424559,#605f72);color:#ffdba3}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"achieve{color:#666;font-size:",[0,32],";text-align:right;width:",[0,120],"}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"achieve wx-text{font-size:",[0,36],";margin-right:",[0,8],"}\n.",[1],"pop-friend-bd .",[1],"item .",[1],"achieve.",[1],"tgold{color:#d29b4b}\n.",[1],"pop-jiasu-result{height:",[0,720],";left:50%;position:fixed;top:50%;transform:translate(-50%,-56%);width:",[0,750],"}\n.",[1],"pop-jiasu-result .",[1],"ifont-closed{bottom:",[0,-100],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-jiasu-result .",[1],"img-bg{height:",[0,720],";left:0;position:absolute;top:0;width:",[0,750],"}\n.",[1],"jiasu-result-bd{height:",[0,400],";margin:",[0,236]," auto 0;padding:",[0,1]," 0;position:relative;width:",[0,580],";z-index:2}\n.",[1],"jiasu-result-bd .",[1],"status{padding-top:",[0,60],";text-align:center}\n.",[1],"jiasu-result-bd .",[1],"get{padding-top:",[0,20],"}\n.",[1],"pop-jiasu-result .",[1],"slogan{background:url(https://pic.c-ctrip.com/train/wechat/robshare/pop-slogan-new.png) no-repeat;background-size:",[0,330]," ",[0,214],";margin:0 auto;position:relative;z-index:5}\n.",[1],"pop-jiasu-result .",[1],"slogan.",[1],"suc{background-position:0 0;height:",[0,54],";width:",[0,294],"}\n.",[1],"pop-jiasu-result .",[1],"slogan.",[1],"welfare{background-position:0 ",[0,-60],";height:",[0,38],";width:",[0,244],"}\n.",[1],"pop-jiasu-result .",[1],"slogan.",[1],"award{background-position:0 ",[0,-110],";height:",[0,38],";width:",[0,326],"}\n.",[1],"pop-jiasu-result .",[1],"slogan.",[1],"fail{background-position:0 ",[0,-160],";height:",[0,54],";width:",[0,294],"}\n.",[1],"pop-jiasu-result .",[1],"jiasu-result-jifen{bottom:",[0,16],";color:#fff;font-size:",[0,26],";position:absolute;text-align:center;width:100%}\n.",[1],"pop-jiasu-result .",[1],"jiasu-result-jifen wx-text{position:relative}\n.",[1],"pop-jiasu-result .",[1],"jiasu-result-jifen wx-text::after{border-bottom:1px solid #fff;border-left:1px solid #fff;content:\x22\x22;height:",[0,12],";margin-top:",[0,-4],";position:absolute;right:",[0,-12],";top:44%;transform:rotate(-135deg);width:",[0,12],"}\n.",[1],"pop-jiasu-result .",[1],"tit{color:#fff;font-size:",[0,28],";margin:",[0,36]," 0 ",[0,60],";position:relative;z-index:5}\n.",[1],"pop-jiasu-result .",[1],"tit .",[1],"tblue{color:#ffe28d;margin:0 ",[0,8],"}\n.",[1],"pop-jiasu-result .",[1],"btn-blue{background-color:initial;background-repeat:no-repeat;background-size:cover;border-radius:0;bottom:",[0,0],";box-sizing:border-box;color:#fff;font-size:",[0,36],";font-weight:600;height:",[0,130],";left:",[0,1],";line-height:",[0,86],";padding:",[0,10]," ",[0,22]," ",[0,34],";position:absolute;right:",[0,1],";width:",[0,578],";z-index:5}\n.",[1],"pop-jiasu-result .",[1],"txt{color:#fff;font-size:",[0,22],";margin:",[0,12]," 0 0;text-align:center}\n.",[1],"pop-jiasu-result .",[1],"coupon{align-items:center;background-repeat:no-repeat;background-size:cover;box-sizing:border-box;display:flex;height:",[0,150],";margin:",[0,40]," auto 0;padding:",[0,16]," ",[0,28]," ",[0,36]," ",[0,26],";position:relative;text-align:left;width:",[0,574],";z-index:5}\n.",[1],"pop-jiasu-result .",[1],"txt + .",[1],"coupon{margin-top:",[0,10],"}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"price{font-size:",[0,24],";font-weight:600;margin:",[0,14]," ",[0,60]," ",[0,14]," ",[0,10],";text-align:center;width:",[0,130],"}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"price .",[1],"strong{font-size:",[0,60],";margin-right:",[0,4],"}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"cont{flex:1}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"strong{font-size:",[0,30],";font-weight:600;line-height:",[0,38],"}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"txt{color:#999;font-size:",[0,22],";margin-top:",[0,4],";text-align:left}\n.",[1],"pop-end .",[1],"status{padding-top:",[0,40],"}\n.",[1],"pop-end .",[1],"tit{margin:",[0,36]," 0 ",[0,40],"}\n.",[1],"pop-end .",[1],"btn-blue{bottom:",[0,60],"}\n.",[1],"pop-end .",[1],"gc{align-items:center;background-image:url(https://images3.c-ctrip.com/train/2021/app/V8.43/xiaochengxu/huoke/img-bg.png);background-repeat:no-repeat;background-size:cover;bottom:",[0,10],";color:#fff;display:flex;font-size:",[0,22],";height:",[0,50],";justify-content:center;left:50%;line-height:",[0,50],";position:absolute;transform:translateX(-50%);white-space:nowrap;width:",[0,430],"}\n.",[1],"banner-box{margin:",[0,30],"}\n.",[1],"banner-box wx-image{width:100%}\n.",[1],"pop-genadv{background-repeat:no-repeat;background-size:",[0,608]," ",[0,632],";height:",[0,632],";margin:0 auto;position:relative;width:",[0,608],"}\n.",[1],"pop-genadv .",[1],"btn-gos{background-color:initial;background-repeat:no-repeat;background-size:",[0,560]," ",[0,148],";bottom:",[0,-64],";height:",[0,148],";left:50%;position:absolute;transform:translateX(-50%);width:",[0,560],"}\n.",[1],"jiasu-gongge{background:#fff;border-radius:4px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;margin:",[0,24]," auto 0;padding:",[0,32]," 0;position:relative;width:",[0,686],";z-index:10}\n.",[1],"jiasu-gongge .",[1],"tit{font-size:",[0,28],";font-weight:600;line-height:",[0,36],";margin:0 ",[0,32]," ",[0,20],";position:relative}\n.",[1],"jiasu-gongge .",[1],"tit::after{border-bottom:1px solid #999;border-left:1px solid #999;content:\x22\x22;height:",[0,12],";margin-top:",[0,-4],";position:absolute;right:0;top:50%;transform:rotate(-135deg);width:",[0,12],"}\n.",[1],"jiasu-gongge-bd{align-items:center;display:flex}\n.",[1],"jiasu-gongge-bd .",[1],"item{flex:1;position:relative;text-align:center}\n.",[1],"jiasu-gongge-bd .",[1],"item wx-image{display:block;height:",[0,84],";margin:0 auto;width:",[0,84],"}\n.",[1],"jiasu-gongge-bd .",[1],"item .",[1],"txt{font-size:",[0,26],"}\n.",[1],"jiasu-gongge-bd .",[1],"item .",[1],"tag{background:#ed4137;border-radius:",[0,30]," ",[0,30]," ",[0,30]," 0;color:#fff;font-size:",[0,20],";left:50%;line-height:",[0,28],";margin-left:",[0,20],";padding:0 ",[0,6],";position:absolute;top:",[0,-4],";width:",[0,73],"}\n.",[1],"jiasu-coupon{background:#fff;border-radius:4px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;margin:",[0,24]," auto 0;padding:",[0,20]," ",[0,32]," ",[0,32],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"jiasu-coupon-hd{align-items:center;display:flex}\n.",[1],"jiasu-coupon-hd .",[1],"cont{flex:1;font-size:",[0,28],";font-weight:600}\n.",[1],"jiasu-coupon-hd .",[1],"btn-used{background:-webkit-linear-gradient(left,#ffa50a,#f70);border-radius:",[0,40],";color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,62],";line-height:",[0,62],";padding:0;width:",[0,186],"}\n.",[1],"jiasu-coupon-bd{overflow:hidden;padding-top:",[0,4],"}\n.",[1],"jiasu-coupon-bd .",[1],"item{align-items:center;background:url(https://pic.c-ctrip.com/train/wechat/robshare/coupon-bg.png) no-repeat;background-size:cover;display:flex;float:left;height:",[0,116],";margin-top:",[0,16],";position:relative;width:",[0,302],"}\n.",[1],"jiasu-coupon-bd .",[1],"item:nth-child(even){float:right}\n.",[1],"jiasu-coupon-bd .",[1],"item .",[1],"tag{color:#fff;font-size:",[0,16],";left:",[0,-8],";line-height:",[0,18],";padding:0 ",[0,8],";position:absolute;top:",[0,8],";transform:rotate(-45deg)}\n.",[1],"jiasu-coupon-bd .",[1],"item .",[1],"cont{flex:1;margin-left:",[0,20],"}\n.",[1],"jiasu-coupon-bd .",[1],"item .",[1],"tit{color:#743600;font-size:",[0,28],";font-weight:600;line-height:",[0,36],"}\n.",[1],"jiasu-coupon-bd .",[1],"item .",[1],"txt{color:#743600;font-size:",[0,20],";line-height:",[0,28],";margin-top:",[0,4],";opacity:.6}\n.",[1],"jiasu-coupon-bd .",[1],"item .",[1],"rbox{text-align:center;width:",[0,100],"}\n.",[1],"jiasu-coupon-bd .",[1],"item .",[1],"price{color:#f70;font-size:",[0,30],";font-weight:600;line-height:",[0,36],";margin-bottom:",[0,2],"}\n.",[1],"jiasu-coupon-bd .",[1],"item .",[1],"price::before{content:\x22\\00A5\x22;font-size:",[0,22],"}\n.",[1],"jiasu-coupon-bd .",[1],"item .",[1],"btn-used{background:#fff;border:",[0,1]," solid #f70;border-radius:4px;color:#f70;font-size:",[0,22],";height:",[0,32],";line-height:",[0,32],";padding:0;width:",[0,80],"}\n.",[1],"jiasu-coupon-more{color:#666;font-size:",[0,24],";line-height:",[0,34],";margin-top:",[0,24],";text-align:center}\n.",[1],"jiasu-coupon-more .",[1],"ifont-arr{color:#ccc;font-size:",[0,20],";margin:-2px 0 0 ",[0,8],";transform:rotate(90deg)}\n.",[1],"cont{flex:1}\n.",[1],"torage{color:#f70}\n.",[1],"newfeat .",[1],"jiasu-top-box{background-size:100% 100%;min-height:",[0,336],";position:relative}\n.",[1],"newfeat .",[1],"jiasu-top-box .",[1],"top-img{display:block;width:100%}\n.",[1],"newfeat .",[1],"jiasu-slogan{align-items:center;bottom:",[0,320],";display:flex;height:",[0,80],";left:",[0,190],";position:absolute}\n.",[1],"newfeat .",[1],"jiasu-slogan .",[1],"tit{background:url(https://pic.c-ctrip.com/train/wechat/robshare/slogan3.png) no-repeat;background-size:",[0,540]," ",[0,200],"}\n.",[1],"newfeat .",[1],"jiasu-slogan .",[1],"tit.",[1],"help{background-position:0 0;height:",[0,44],";width:",[0,520],"}\n.",[1],"newfeat .",[1],"jiasu-slogan .",[1],"tit.",[1],"suc{background-position:0 ",[0,-60],";height:",[0,44],";width:",[0,540],"}\n.",[1],"newfeat .",[1],"jiasu-slogan .",[1],"tit.",[1],"finish{background-position:0 ",[0,-120],";height:",[0,80],";width:",[0,330],"}\n.",[1],"newfeat .",[1],"jiasu-tick{bottom:",[0,140],";box-sizing:border-box;height:",[0,180],";left:50%;margin-left:",[0,-240],";padding:",[0,75]," 0 0 ",[0,40],";position:absolute;width:",[0,480],";z-index:10}\n.",[1],"newfeat .",[1],"jiasu-tick wx-view{color:rgba(6,40,85,.24);font-size:",[0,32],";margin-top:",[0,30],"}\n.",[1],"newfeat .",[1],"jiasu-tick .",[1],"l{margin:",[0,10]," 0}\n.",[1],"newfeat .",[1],"jiasu-tick .",[1],"city{color:rgba(6,40,85,.5);font-size:",[0,32],";font-weight:600;margin:0 ",[0,24],";position:relative}\n.",[1],"jiasu-tick .",[1],"city::after,.",[1],"newfeat .",[1],"jiasu-tick .",[1],"city::before{border-color:rgba(6,40,85,.24);border-style:solid;content:\x22\x22;height:",[0,20],";position:absolute;width:",[0,7],"}\n.",[1],"newfeat .",[1],"jiasu-tick .",[1],"city::before{border-width:",[0,4]," 0 0 ",[0,4],";left:",[0,-15],";top:0}\n.",[1],"newfeat .",[1],"jiasu-tick .",[1],"city::after{border-width:0 ",[0,4]," ",[0,4]," 0;bottom:0;right:",[0,-15],"}\n.",[1],"newfeat .",[1],"jiasu-tag{background:-webkit-linear-gradient(-45deg,#f77668,#ed4137);border-radius:",[0,20]," ",[0,20]," ",[0,20]," 0;color:#fff!important;font-size:",[0,20],";height:",[0,40],";line-height:",[0,40],";padding:0 ",[0,10],";position:absolute;right:",[0,38],";top:",[0,-8],"}\n.",[1],"newfeat .",[1],"white-box{background-color:#fff;border-radius:4px;box-shadow:0 0 16px rgb(27,35,63,.08);box-sizing:border-box;margin:",[0,-90]," ",[0,30]," ",[0,24],";position:relative;z-index:10}\n.",[1],"newfeat .",[1],"finish-box,.",[1],"newfeat .",[1],"jiasu-box{background-image:url(https://pic.c-ctrip.com/train/wechat/robshare/jiasu-hd.png);background-repeat:no-repeat;background-size:100% ",[0,140],"}\n.",[1],"newfeat .",[1],"jiasu-hd{align-items:center;display:flex;height:",[0,132],";padding:0 ",[0,30],"}\n.",[1],"newfeat .",[1],"jiasu-hd .",[1],"icon-supman{background:url(//pic.c-ctrip.com/train/wechat/icon-supman-s.png) no-repeat;background-size:cover;height:",[0,120],";margin-right:",[0,24],";width:",[0,120],"}\n.",[1],"newfeat .",[1],"jiasu-hd .",[1],"tit{font-size:",[0,36],";font-weight:600;line-height:",[0,42],"}\n.",[1],"newfeat .",[1],"jiasu-hd .",[1],"txt{color:#999;font-size:",[0,24],";line-height:",[0,30],";margin-top:",[0,4],"}\n.",[1],"newfeat .",[1],"jiasu-bd{background:-webkit-linear-gradient(top,#fff4ed,#fff 80%);border-radius:6px 6px 0 0;margin:",[0,10]," ",[0,16]," 0;padding:",[0,28]," ",[0,16]," ",[0,32],"}\n.",[1],"newfeat .",[1],"jiasu-line{background:#ffe5d7;border-radius:",[0,20],";height:",[0,20],";position:relative}\n.",[1],"newfeat .",[1],"jiasu-line .",[1],"line{background:-webkit-linear-gradient(left,#ffda8e,#ff692b);border-radius:",[0,20],";height:",[0,20],";left:0;position:absolute;top:0}\n.",[1],"newfeat .",[1],"jiasu-line .",[1],"line::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/jiasu-line-dot.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,36],";position:absolute;right:",[0,-4],";top:50%;transform:translateY(-50%);width:",[0,64],"}\n.",[1],"newfeat .",[1],"jiasu-label{display:flex;flex-flow:row wrap;justify-content:space-between;margin:",[0,20]," 0 ",[0,54],";position:relative}\n.",[1],"newfeat .",[1],"jiasu-label .",[1],"item{color:#999;font-size:",[0,22],";line-height:",[0,34],"}\n.",[1],"newfeat .",[1],"jiasu-label .",[1],"item.",[1],"cur{color:#f70;font-weight:600}\n.",[1],"newfeat .",[1],"jiasu-txt{font-size:",[0,24],";margin-bottom:",[0,16],";text-align:center}\n.",[1],"newfeat .",[1],"jiasu-btnbox{margin:0 auto;width:",[0,622],"}\n.",[1],"newfeat .",[1],"jiasu-btnbox wx-button{border-radius:104px;color:#fff;font-size:",[0,40],";font-weight:600;height:",[0,104],";line-height:",[0,104],";margin-bottom:",[0,24],";overflow:initial}\n.",[1],"newfeat .",[1],"jiasu-btnbox wx-button:last-child{margin-bottom:0}\n.",[1],"newfeat .",[1],"jiasu-btnbox .",[1],"btn-orage{background-repeat:no-repeat;background-size:cover}\n.",[1],"newfeat .",[1],"jiasu-btnbox .",[1],"btn-blue{border:1px solid #19a0f0;color:#19a0f0}\n.",[1],"newfeat .",[1],"jiasu-btnbox .",[1],"btn-blue.",[1],"mt20{margin-top:",[0,20],"}\n.",[1],"newfeat .",[1],"jiasu-btnbox .",[1],"tag{background:#f63b21;border-radius:",[0,40]," ",[0,40]," ",[0,40]," 0;font-size:",[0,22],";line-height:",[0,40],";padding:0 ",[0,12],";position:absolute;right:0;top:",[0,-12],"}\n.",[1],"newfeat .",[1],"jiasu-btnbox .",[1],"btn-2line{line-height:",[0,50],";padding-top:",[0,8],"}\n.",[1],"newfeat .",[1],"jiasu-btnbox .",[1],"btn-2line .",[1],"txt{display:block;font-size:",[0,22],";font-weight:400;line-height:",[0,30],";margin-top:",[0,-2],"}\n.",[1],"newfeat .",[1],"finish-box{padding:",[0,50]," ",[0,32],";position:relative;text-align:center}\n.",[1],"newfeat .",[1],"finish-box.",[1],"suc .",[1],"finish-bd::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/finish-suc.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,76],";left:50%;position:absolute;top:",[0,20],";transform:translateX(-50%);width:",[0,416],"}\n.",[1],"newfeat .",[1],"finish-bd .",[1],"tit{font-size:",[0,36],";font-weight:600;line-height:",[0,42],"}\n.",[1],"newfeat .",[1],"finish-bd .",[1],"txt{color:#f70;font-size:",[0,24],";font-weight:600;line-height:",[0,34],"}\n.",[1],"newfeat .",[1],"finish-bd{margin-bottom:",[0,52],"}\n.",[1],"newfeat .",[1],"txt-warn{color:#ff1313;font-size:",[0,24],";left:0;position:absolute;top:",[0,44],"}\n.",[1],"advs-box{margin:0 ",[0,30]," ",[0,24],"}\n.",[1],"advs-box wx-image{border-radius:6px;display:block;height:auto;width:100%}\n.",[1],"qp-shuangtongdao{align-items:center;display:flex}\n.",[1],"qp-shuangtongdao .",[1],"img-std{background:url(https://pic.c-ctrip.com/train/wechat/robshare/tag-std.png) no-repeat;background-size:cover;height:",[0,36],";width:",[0,322],"}\n.",[1],"qp-shuangtongdao .",[1],"ifont-qus{color:#999;font-size:",[0,26],";margin-left:",[0,8],"}\n.",[1],"qp-shuangtongdao .",[1],"rbox{flex:1;text-align:right}\n.",[1],"qp-shuangtongdao .",[1],"item{color:#0086f6;display:inline-block;font-size:",[0,24],";margin-left:",[0,16],";margin-top:-2px;vertical-align:middle}\n.",[1],"qp-shuangtongdao .",[1],"item::before{background:#0086f6;content:\x22\x22;display:inline-block;height:",[0,4],";margin:-2px ",[0,8]," 0 0;vertical-align:middle;width:",[0,4],"}\n.",[1],"ruleCard.",[1],"backmask{background-color:transparent;bottom:0;left:0;position:fixed;right:0;top:0;transition:all .3s ease-in-out;z-index:-1}\n.",[1],"ruleCard.",[1],"backmask.",[1],"active{background-color:rgba(0,0,0,.7);z-index:960}\n.",[1],"ruleCard-main{bottom:0;left:0;min-height:",[0,88],";position:absolute;width:",[0,750],"}\n.",[1],"ruleCard-main.",[1],"pop-botm{background:#fff;border-radius:16px 16px 0 0;bottom:0;left:0;padding-bottom:env(safe-area-inset-bottom);position:fixed;right:0;top:auto;transform:translate3d(0,200%,0);transition:all .3s ease-in-out;z-index:1000}\n.",[1],"ruleCard-main.",[1],"active{transform:translate3d(0,0,0)}\n.",[1],"ruleCard-main-head{background-color:#fff;border-radius:8px 8px 0 0;font-size:#333;font-size:",[0,34],";font-weight:500;height:",[0,88],";letter-spacing:0;line-height:",[0,88],";position:relative;text-align:center}\n.",[1],"ruleCard-main-head .",[1],"ifont-closed-line{color:#666;cursor:pointer;font-size:",[0,28],";font-weight:400;height:",[0,28],";left:",[0,30],";line-height:1;position:absolute;text-align:center;top:",[0,30],";width:",[0,28],"}\n.",[1],"ruleCard-main-body{background-color:#fff;box-sizing:border-box;padding:",[0,32]," ",[0,40]," ",[0,74],"}\n.",[1],"ruleCard-main-body.",[1],"scroll{max-height:",[0,800],";overflow:auto}\n.",[1],"ruleCard-main-body .",[1],"ruleCard-main-item{color:#333;font-size:",[0,28],";font-weight:400;line-height:",[0,44],";margin-bottom:",[0,44],"}\n.",[1],"ruleCard-main-body .",[1],"ruleCard-main-item:last-child{margin-bottom:0}\n.",[1],"reduce-coupon{background-color:#fff;border-radius:",[0,12],";box-shadow:0 0 20px 0 rgba(0,0,0,.07);margin:",[0,24]," auto;padding-bottom:",[0,32],";width:",[0,686],"}\n.",[1],"reduce-coupon .",[1],"tit{align-items:center;background:url(https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/wechat_qpzlyhxklc/pic-zhuangshi.png) no-repeat 100% 0;background-size:contain;color:#333;display:flex;font-size:",[0,28],";font-weight:600;gap:",[0,16],";height:",[0,80],";padding:0 ",[0,32],"}\n.",[1],"reduce-coupon .",[1],"tit .",[1],"sub{color:#999;font-size:",[0,22],";font-weight:400}\n.",[1],"reduce-coupon .",[1],"cont{align-items:flex-end;display:flex;justify-content:space-between;padding:0 ",[0,32],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc{align-items:center;display:flex;gap:",[0,16],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc wx-image{height:",[0,64],";width:",[0,64],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text{text-align:left}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text .",[1],"sub{color:#333;font-size:",[0,30],";font-weight:500;line-height:",[0,40],";margin-bottom:",[0,10],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text .",[1],"price{align-items:flex-end;color:#f70;display:flex;font-size:",[0,22],";line-height:1}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text .",[1],"price .",[1],"b{font-size:",[0,30],";font-weight:500;margin-right:",[0,4],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text .",[1],"price wx-text{color:#666;text-decoration:line-through}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"btn{position:relative}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"tag{background:#ff5d03;border-radius:",[0,20],";color:#fff;font-size:",[0,22],";padding:",[0,4]," ",[0,8],";position:absolute;right:0;top:",[0,-56],";white-space:nowrap}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"tag::before{background:url(https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/wechat_qpzlyhxklc/shape_orange.png) no-repeat;background-size:contain;bottom:",[0,-6],";content:\x22\x22;height:",[0,6],";left:",[0,40],";position:absolute;width:",[0,12],"}\n.",[1],"reduce-coupon .",[1],"cont wx-button{background:linear-gradient(-90deg,#f70,#ffa50a);border-radius:",[0,8],";color:#fff;font-size:",[0,26],";height:",[0,60],";width:",[0,144],"}\n.",[1],"chunyun{padding-bottom:",[0,60],"}\n.",[1],"chunyun .",[1],"jiasu-tick wx-view{color:rgba(167,37,47,.5)}\n.",[1],"chunyun .",[1],"jiasu-tick .",[1],"city{color:#b52732}\n.",[1],"chunyun .",[1],"jiasu-tick .",[1],"city::after,.",[1],"chunyun .",[1],"jiasu-tick .",[1],"city::before{border-color:rgba(210,85,95,.5)}\n.",[1],"chunyun .",[1],"assist-task-container,.",[1],"chunyun .",[1],"jiasu-coupon,.",[1],"chunyun .",[1],"jiasu-gongge,.",[1],"chunyun .",[1],"jiaus-friend,.",[1],"chunyun .",[1],"qp-white,.",[1],"chunyun .",[1],"rule-box,.",[1],"chunyun .",[1],"white-box{background:#ffedec;border:1px solid #ffeae9;border-radius:6px;box-shadow:none}\n.",[1],"chunyun .",[1],"qp-white::after,.",[1],"chunyun .",[1],"qp-white::before,.",[1],"chunyun .",[1],"white-box::after,.",[1],"chunyun .",[1],"white-box::before{background:url(https://pic.c-ctrip.com/train/wechat/robshare/2019chunyun/corners-bg.png) no-repeat;background-size:100% ",[0,56],";content:\x22\x22;height:",[0,28],";left:-1px;position:absolute;right:-1px}\n.",[1],"chunyun .",[1],"qp-white::before,.",[1],"chunyun .",[1],"white-box::before{background-position:0 0;top:-1px}\n.",[1],"chunyun .",[1],"qp-white::after,.",[1],"chunyun .",[1],"white-box::after{background-position:0 ",[0,-28],";bottom:-1px}\n.",[1],"chunyun .",[1],"qp-shuangtongdao .",[1],"item{color:#f85e53}\n.",[1],"chunyun .",[1],"qp-shuangtongdao .",[1],"item::before{background:#f85e53}\n.",[1],"chunyun .",[1],"qp-speed-line{background:#ffd1ce}\n.",[1],"chunyun .",[1],"qp-speed-line .",[1],"item{background:-webkit-linear-gradient(left,#ffac60,#f63b2e) 80%}\n.",[1],"chunyun .",[1],"qp-speed-line .",[1],"item::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/2019chunyun/speed-train.png) no-repeat;background-size:cover;right:",[0,-36],";width:",[0,72],"}\n.",[1],"chunyun .",[1],"qp-white .",[1],"tit{color:#562308}\n.",[1],"chunyun .",[1],"qp-white .",[1],"txt{color:#8f482e}\n.",[1],"chunyun .",[1],"qp-white .",[1],"txt .",[1],"torage{color:#f51a0b}\n.",[1],"chunyun .",[1],"btn-line,.",[1],"chunyun .",[1],"btn-line-go,.",[1],"chunyun .",[1],"jiasu-btnbox .",[1],"btn-blue{background:#ffedec;border-color:#f51a0b;color:#f51a0b}\n.",[1],"chunyun .",[1],"btn-line-go wx-text{color:#f51a0b}\n.",[1],"chunyun .",[1],"jiasu-coupon-hd .",[1],"cont,.",[1],"chunyun .",[1],"jiasu-gongge .",[1],"tit,.",[1],"chunyun .",[1],"jiasu-hd .",[1],"tit,.",[1],"chunyun .",[1],"jiaus-friend .",[1],"tit,.",[1],"chunyun .",[1],"rule-box .",[1],"tit{color:#562308}\n.",[1],"chunyun .",[1],"jiasu-hd .",[1],"txt,.",[1],"chunyun .",[1],"jiaus-friend .",[1],"tit .",[1],"showall{color:#8f482e}\n.",[1],"chunyun .",[1],"jiasu-gongge-bd .",[1],"item .",[1],"txt{color:#562308}\n.",[1],"chunyun .",[1],"jiasu-coupon-hd .",[1],"btn-used{background:-webkit-linear-gradient(left,rgba(255,138,94,.6),#f63b2e);box-shadow:none}\n.",[1],"chunyun .",[1],"jiasu-coupon-bd .",[1],"item{background:url(https://pic.c-ctrip.com/train/wechat/robshare/2019chunyun/coupon-bg.png) no-repeat;background-size:cover}\n.",[1],"chunyun .",[1],"jiasu-coupon-bd .",[1],"item .",[1],"price{color:#f51a0b}\n.",[1],"chunyun .",[1],"jiasu-coupon-bd .",[1],"item .",[1],"btn-used{border:",[0,1]," solid #f51a0b;color:#f51a0b}\n.",[1],"chunyun .",[1],"jiasu-coupon-more,.",[1],"chunyun .",[1],"jiasu-coupon-more .",[1],"ifont-arr{color:#8f482e}\n.",[1],"chunyun .",[1],"rule-box .",[1],"item{color:#562308}\n.",[1],"chunyun .",[1],"finish-box,.",[1],"chunyun .",[1],"jiasu-box{background-image:none}\n.",[1],"chunyun .",[1],"jiasu-bd{background:-webkit-linear-gradient(top,#fff,#fff1f0 25%)}\n.",[1],"chunyun .",[1],"assist-task-container .",[1],"task-box .",[1],"task-btn{background:-webkit-linear-gradient(0deg,rgba(255,138,94,.6),#f63b2e)}\n.",[1],"chunyun .",[1],"qp-shuangtongdao .",[1],"img-std{background:url(https://pic.c-ctrip.com/train/wechat/robshare/2019chunyun/tag-std.png) no-repeat;background-size:cover}\n.",[1],"chunyun .",[1],"qp-speed-stage .",[1],"item.",[1],"current::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/2019chunyun/speed-stage-cur.png) no-repeat;background-size:cover}\n.",[1],"tit-liuming{background:url(https://pic.c-ctrip.com/train/wechat/robshare/tit-liuming.png) no-repeat;background-size:cover;height:",[0,50],";margin:",[0,100]," auto ",[0,32],";width:",[0,400],"}\n.",[1],"tit-liuming + .",[1],"txt{font-size:",[0,28],"}\n.",[1],"jiasu-fanbei-box{height:",[0,426],";margin:",[0,210]," auto 0;padding:",[0,1]," 0;position:relative;width:",[0,580],";z-index:2}\n.",[1],"jiasu-fanbei-box .",[1],"tit{font-size:",[0,28],";font-weight:600;line-height:",[0,40],";text-align:center}\n.",[1],"jiasu-fanbei-bd{align-items:center;color:#fff;display:flex;flex-flow:row wrap;justify-content:space-between;margin:",[0,-20]," auto 0;text-align:center;width:",[0,510],"}\n.",[1],"jiasu-fanbei-bd .",[1],"item{background-repeat:no-repeat;background-size:cover;box-sizing:border-box;font-weight:600;height:",[0,146],";padding-top:",[0,24],";width:",[0,184],"}\n.",[1],"jiasu-fanbei-bd .",[1],"star{background-image:url(https://pic.c-ctrip.com/train/wechat/robshare/pop-fanbei-star.png)}\n.",[1],"jiasu-fanbei-bd .",[1],"end{background-image:url(https://pic.c-ctrip.com/train/wechat/robshare/pop-fanbei-end.png)}\n.",[1],"jiasu-fanbei-bd .",[1],"mid{background:url(https://pic.c-ctrip.com/train/wechat/robshare/pop-fanbei-r.png) no-repeat bottom;background-size:",[0,106]," ",[0,6],";font-size:",[0,24],";padding-bottom:",[0,12],";width:",[0,106],"}\n.",[1],"jiasu-fanbei-bd .",[1],"t{font-size:",[0,22],";line-height:",[0,46],"}\n.",[1],"jiasu-fanbei-bd .",[1],"s{font-family:DIN Alternate;font-size:",[0,56],";margin-right:",[0,4],"}\n.",[1],"jiasu-fanbei-bd .",[1],"x{font-size:",[0,24],";margin-top:",[0,20],"}\n.",[1],"jiasu-coupon-box{box-sizing:border-box;height:",[0,426],";margin:",[0,210]," auto 0;padding-top:",[0,110],";position:relative;width:",[0,580],";z-index:2}\n.",[1],"jiasu-coupon-list{-webkit-overflow-scrolling:touch;max-height:",[0,240],";overflow-y:auto}\n.",[1],"jiasu-coupon-list .",[1],"item{align-items:center;background-repeat:no-repeat;background-size:cover;box-sizing:border-box;display:flex;height:",[0,150],";margin:",[0,-24]," auto 0;padding:",[0,10]," ",[0,20]," ",[0,30],";width:",[0,574],"}\n.",[1],"jiasu-coupon-list .",[1],"item:first-child{margin-top:0}\n.",[1],"jiasu-coupon-list .",[1],"item:last-child{margin-bottom:",[0,50],"}\n.",[1],"jiasu-coupon-list .",[1],"lbox{font-size:",[0,22],";text-align:center;width:",[0,158],"}\n.",[1],"jiasu-coupon-list .",[1],"lbox .",[1],"strong{font-size:",[0,60],";font-weight:600;margin-right:1px}\n.",[1],"jiasu-coupon-list .",[1],"cont{flex:1;margin-left:",[0,2],"}\n.",[1],"jiasu-coupon-list .",[1],"cont .",[1],"strong{font-size:",[0,30],";font-weight:600}\n.",[1],"jiasu-coupon-list .",[1],"cont .",[1],"tag{border-radius:2px;color:#fff;display:inline-block;font-size:",[0,20],";font-weight:400;line-height:",[0,28],";margin:-2px 0 0 ",[0,12],";padding:0 ",[0,4],";vertical-align:middle}\n.",[1],"jiasu-coupon-list .",[1],"cont .",[1],"s{color:#89a0c2;font-size:",[0,22],"}\n.",[1],"jiasu-coupon-after{background-repeat:no-repeat;background-size:",[0,536]," ",[0,80],";height:",[0,80],";left:",[0,22],";position:absolute;right:",[0,22],";top:",[0,246],";width:",[0,536],";z-index:2}\n.",[1],"stu-coupon{margin-top:",[0,48],"}\n.",[1],"stu-coupon .",[1],"item{align-items:center;background:#fff6ef;border-radius:6px;color:#83451d;display:flex;height:",[0,104],";margin-top:",[0,16],";padding:0 ",[0,16]," 0 ",[0,8],";position:relative}\n.",[1],"stu-coupon .",[1],"item::after,.",[1],"stu-coupon .",[1],"item::before{background:#fff;border-radius:",[0,24],";content:\x22\x22;height:",[0,24],";position:absolute;right:",[0,170],";width:",[0,24],"}\n.",[1],"stu-coupon .",[1],"item::before{top:",[0,-12],"}\n.",[1],"stu-coupon .",[1],"item::after{bottom:",[0,-12],"}\n.",[1],"stu-coupon .",[1],"lbox{font-size:",[0,24],";text-align:center;width:",[0,110],"}\n.",[1],"stu-coupon .",[1],"lbox .",[1],"strong{font-size:",[0,48],";font-weight:600;margin-right:1px}\n.",[1],"stu-coupon .",[1],"cont{flex:1}\n.",[1],"stu-coupon .",[1],"cont .",[1],"tit{font-size:",[0,28],";font-weight:600}\n.",[1],"stu-coupon .",[1],"cont .",[1],"s{font-size:",[0,22],";margin-top:2px;opacity:.7}\n.",[1],"stu-coupon .",[1],"cont .",[1],"tag{background:#fff;border:",[0,1]," solid #ffdcbf;border-radius:2px;color:#f70;display:inline-block;font-size:",[0,20],";font-weight:400;line-height:",[0,30],";margin:-2px 0 0 ",[0,8],";padding:0 ",[0,8],";vertical-align:middle}\n.",[1],"stu-coupon .",[1],"btn-get{background:-webkit-linear-gradient(left,#ffa50a,#f70);border-radius:4px;color:#fff;font-size:",[0,24],";font-weight:600;height:",[0,52],";line-height:",[0,52],";padding:0;width:",[0,136],"}\n.",[1],"stu-coupon .",[1],"btn-get[disabled]{background:#eee;color:#999;font-size:",[0,26],";font-weight:400}\n.",[1],"banner-jinli{background-size:cover;height:",[0,142],";margin-top:",[0,20],";position:relative;width:",[0,622],"}\n.",[1],"banner-jinli .",[1],"btn-go{background:-webkit-linear-gradient(top left,#ff8a5b,#ff155b);border-radius:",[0,66],";color:#fff;font-size:",[0,26],";height:",[0,62],";line-height:",[0,62],";padding:0;position:absolute;right:",[0,28],";top:",[0,38],";width:",[0,186],"}\n.",[1],"xinke-tequan{background:#fff;border-radius:6px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;margin:",[0,24]," auto ",[0,40],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"xinke-tequan-hd{align-items:center;background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/robshare-equity-hd.png) no-repeat;background-size:100% ",[0,134],";border-radius:6px 6px 0 0;display:flex;height:",[0,134],";padding:0 ",[0,32],"}\n.",[1],"gifts-temp{background:linear-gradient(-180deg,#ffe3e3,#fff 20%);border-radius:6px 6px 6px 6px;box-shadow:0 0 20px 0 rgba(0,0,0,.07);margin:",[0,24]," auto 0;padding:0 ",[0,32]," ",[0,32],";width:",[0,622],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-hd{align-items:center;background:url(https://images3.c-ctrip.com/train/applets/8.17/bg_oem@3x.png) no-repeat;background-size:100% 100%;display:flex;height:",[0,134],";justify-content:space-around;width:100%}\n.",[1],"gifts-temp .",[1],"cont-wrap{flex:1}\n.",[1],"gifts-temp .",[1],"gifts-temp-hd .",[1],"tit{font-size:",[0,32],";font-weight:600}\n.",[1],"gifts-temp .",[1],"gifts-temp-hd .",[1],"txt{color:#a3a3b5;font-size:",[0,22],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-hd .",[1],"btn-get{background:#ff5164;border-radius:",[0,33],";color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,62],";line-height:",[0,62],";text-align:center;width:",[0,186],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd{align-items:flex-end;display:flex;height:",[0,190],";margin-top:",[0,-28],";overflow-x:auto}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"cashback{background:url(https://images3.c-ctrip.com/train/applets/8.17/bg_cash@3x.png) no-repeat;background-size:100% 100%;color:#d83535;font-size:",[0,40],";font-weight:600;height:",[0,112],";line-height:",[0,112],";text-align:center;width:100%}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"pr{font-size:",[0,52],";margin-right:",[0,10],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"pr::before{content:\x22￥\x22;font-size:",[0,32],"}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"tit{color:#955d32;font-size:",[0,40],";font-weight:600;height:",[0,56],";padding:",[0,28]," 0;text-align:center}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"pr{font-size:",[0,48],";margin-right:",[0,10],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"newcustomer{width:100%}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"ifont-detail{color:#d3ad90;margin-left:",[0,4],"}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"item-wrap{display:flex;gap:",[0,8],";justify-content:left;position:relative}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"item{align-items:center;background:#fff;border-radius:6px 6px 6px 6px;box-shadow:inset 0 0 15px 0 rgba(255,130,146,.25);display:flex;flex-direction:column;flex-shrink:0;height:",[0,158],";width:",[0,180],"}\n.",[1],"gifts-temp .",[1],"item wx-image{float:left;height:",[0,90],";position:relative;transform:translateY(-24%);width:",[0,90],"}\n.",[1],"gifts-temp .",[1],"item .",[1],"txt-wrap{align-items:center;display:flex;flex-direction:column;position:relative;transform:translateY(-26%)}\n.",[1],"gifts-temp .",[1],"item .",[1],"txt-wrap .",[1],"name{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600;letter-spacing:0;line-height:",[0,36],"}\n.",[1],"gifts-temp .",[1],"item .",[1],"txt-wrap .",[1],"desc{color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,30],";margin-top:",[0,4],"}\n.",[1],"gifts-temp .",[1],"add{height:",[0,20],";position:relative;width:100%}\n.",[1],"gifts-temp .",[1],"add wx-image{height:",[0,62],";left:50%;position:absolute;top:-75%;transform:translate(-50%);width:",[0,62],"}\n.",[1],"cashback-coupon{align-items:center;background:#fff;border-radius:10px;border-radius:4px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);display:flex;height:",[0,128],";margin:",[0,16]," ",[0,32],";padding:0 ",[0,32],"}\n.",[1],"cashback-coupon .",[1],"icon-cashback{background:url(https://images3.c-ctrip.com/train/applets/8.17/ic_money@3x.png) no-repeat;background-size:cover;height:",[0,60],";margin-right:",[0,16],";width:",[0,60],"}\n.",[1],"cashback-coupon .",[1],"cont{flex:1}\n.",[1],"cashback-coupon .",[1],"tit{font-size:",[0,32],";font-weight:600;line-height:",[0,42],"}\n.",[1],"cashback-coupon .",[1],"tit .",[1],"price{color:#f60;margin-right:",[0,4],"}\n.",[1],"cashback-coupon .",[1],"txt{color:#999;font-size:",[0,24],";line-height:",[0,30],";margin-top:",[0,8],"}\n.",[1],"cashback-coupon .",[1],"btn-cashback{background:-webkit-linear-gradient(left,#ffa50a,#f70);border-radius:16px;border-radius:",[0,40],";color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,62],";line-height:",[0,64],";padding:0;width:",[0,186],"}\n.",[1],"cashback-coupon .",[1],"btn-cashback::after{border:0}\n.",[1],"cashback-coupon .",[1],"ifont-detail{font-size:",[0,20],";line-height:",[0,2],";margin-left:",[0,4],"}\n.",[1],"pop-fanxian-xinke{background:url(https://images3.c-ctrip.com/train/app/828/qiangpiao/xiaochengxu/pop2/pop_bg.png) no-repeat;background-size:100% 100%}\n.",[1],"pop-fanxian-xinke,.",[1],"pop-fanxian-xinke.",[1],"new{height:",[0,770],";left:50%;position:fixed;top:50%;transform:translate(-50%,-50%);width:",[0,680],";z-index:3002}\n.",[1],"pop-fanxian-xinke.",[1],"new{background:url(https://images3.c-ctrip.com/train/dulujie/pop_bg.png) no-repeat;background-size:100% 100%}\n.",[1],"pop-fanxian-xinke .",[1],"txt{color:#fff;font-size:",[0,26],";margin-top:",[0,272],";text-align:center}\n.",[1],"pop-fanxian-xinke .",[1],"bd{display:flex;justify-content:center;margin-top:",[0,84],"}\n.",[1],"pop-fanxian-xinke .",[1],"bd.",[1],"widen{margin-top:",[0,104],"}\n.",[1],"pop-fanxian-xinke .",[1],"item{height:",[0,240],";text-align:center;width:",[0,260],"}\n.",[1],"pop-fanxian-xinke .",[1],"item .",[1],"price{color:#624040;display:block;font-size:",[0,56],";font-weight:500;line-height:",[0,44],";padding-top:",[0,26],"}\n.",[1],"pop-fanxian-xinke .",[1],"item .",[1],"price::before{content:\x22￥\x22;font-size:",[0,40],";margin-right:",[0,-2],"}\n.",[1],"pop-fanxian-xinke .",[1],"item.",[1],"fanxian{background:url(https://images3.c-ctrip.com/train/app/828/qiangpiao/xiaochengxu/pop2/pop_money.png) no-repeat;background-size:100% 100%;margin-right:",[0,-12],"}\n.",[1],"pop-fanxian-xinke .",[1],"item.",[1],"fanxian.",[1],"widen{background:url(https://images3.c-ctrip.com/train/app/828/qiangpiao/xiaochengxu/pop2/pop_money_2.png) no-repeat;background-size:100% 100%;height:",[0,200],";width:",[0,496],"}\n.",[1],"pop-fanxian-xinke .",[1],"item.",[1],"fanxian.",[1],"widen .",[1],"price{float:right;font-size:",[0,70],";padding-right:",[0,72],";padding-top:",[0,36],"}\n.",[1],"pop-fanxian-xinke .",[1],"item.",[1],"xinke{background:url(https://images3.c-ctrip.com/train/app/828/qiangpiao/xiaochengxu/pop2/pop_120libao.png) no-repeat;background-size:100% 100%;margin-left:",[0,-12],"}\n.",[1],"pop-fanxian-xinke .",[1],"btn{background:url(https://images3.c-ctrip.com/train/app/828/qiangpiao/xiaochengxu/pop2/pop_bt_lingqu.png) no-repeat;background-size:100% 100%;color:#924000;font-size:",[0,36],";height:",[0,136],";line-height:",[0,116],";margin-top:",[0,-10],";width:",[0,540],"}\n.",[1],"pop-fanxian-xinke .",[1],"btn.",[1],"widen{margin-top:",[0,8],"}\n.",[1],"pop-fanxian-xinke .",[1],"ifont-closed{bottom:",[0,-130],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-fanxian-xinke .",[1],"ifont-triangle{color:#bb7c4b;font-size:",[0,24],";margin-left:",[0,4],";margin-top:",[0,-2],";-webkit-transform:rotate(-90deg);-moz-transform:rotate(-90deg);-o-transform:rotate(-90deg);-ms-transform:rotate(-90deg);transform:rotate(-90deg)}\n.",[1],"banner-jinli{background:#fff;background:url(https://images3.c-ctrip.com/train/applets/8.17/bg_qiangpiao@3x.png) no-repeat;background-size:100% 100%;border-radius:4px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;height:",[0,134],";margin:",[0,24]," auto 0;width:",[0,686],"}\n.",[1],"pop-fanxian-xinke .",[1],"btn.",[1],"breathe{animation:breathe 1s linear infinite}\n.",[1],"pop-fanxian-xinke .",[1],"dialog-hd{display:flex;left:",[0,22],";position:absolute;top:",[0,-100],"}\n.",[1],"pop-fanxian-xinke .",[1],"dialog-hd .",[1],"avatar{background:url(\x22https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png\x22) no-repeat;background-size:100% 100%;border:2px solid #fff;border-radius:50%;height:",[0,88],";width:",[0,88],"}\n.",[1],"pop-fanxian-xinke .",[1],"dialog-hd .",[1],"txt{background:url(\x22https://images3.c-ctrip.com/train/dulujie/bg_dialog2@3x.png\x22) no-repeat;background-size:100% 100%;color:#fff;font-size:",[0,28],";height:",[0,88],";line-height:",[0,88],";margin-left:",[0,16],";margin-top:0;text-align:center;width:",[0,436],"}\n.",[1],"pop-share-guide{background:url(https://images3.c-ctrip.com/train/dulujie/bg1@3x.png) no-repeat;background-size:100% 100%;height:",[0,830],";left:50%;position:fixed;top:50%;transform:translate(-50%,-50%);width:",[0,750],";z-index:3002}\n.",[1],"pop-share-guide.",[1],"luck{background:url(https://images3.c-ctrip.com/train/dulujie/bg-6.png) no-repeat;background-size:100% 100%;height:",[0,940],"}\n.",[1],"pop-share-guide.",[1],"luckReceived{background:url(https://images3.c-ctrip.com/train/dulujie/bg-7.png) no-repeat;background-size:100% 100%;height:",[0,896],"}\n.",[1],"pop-share-guide .",[1],"hd{color:#fff;font-size:",[0,28],";font-weight:600;padding-top:",[0,264],";text-align:center}\n.",[1],"pop-share-guide .",[1],"bd .",[1],"avatar{background:url(\x22https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png\x22) no-repeat;background-size:100% 100%;border:2px solid #fff;border-radius:50%;box-shadow:0 0 16px rgba(20,152,255,.15);height:",[0,84],";left:",[0,136],";position:absolute;top:",[0,360],";width:",[0,84],"}\n.",[1],"pop-share-guide .",[1],"bd .",[1],"tips{color:#0086f6;font-size:",[0,28],";left:",[0,248],";line-height:",[0,44],";position:absolute;top:",[0,360],";width:",[0,362],"}\n.",[1],"pop-share-guide .",[1],"txt{color:#fff;font-size:",[0,24],";left:50%;opacity:.7;position:absolute;text-align:center;top:",[0,520],";transform:translateX(-50%);width:",[0,600],"}\n.",[1],"pop-share-guide .",[1],"btn{background:url(https://images3.c-ctrip.com/train/dulujie/btn_1@3x%20.png) no-repeat;background-size:100% 100%;height:",[0,196],";position:absolute;top:",[0,520],";width:100%}\n.",[1],"pop-share-guide .",[1],"btn.",[1],"yellow{background:url(https://images3.c-ctrip.com/train/dulujie/bt-1.png) no-repeat;background-size:100% 100%;height:",[0,196],";position:absolute;top:",[0,630],";width:100%}\n.",[1],"pop-share-guide .",[1],"received-text{align-items:center;color:#fff;display:flex;font-size:",[0,28],";font-weight:600;left:50%;position:absolute;top:",[0,690],";transform:translateX(-50%)}\n.",[1],"pop-share-guide .",[1],"ifont-arr{font-size:",[0,20],";margin-left:",[0,6],"}\n.",[1],"pop-share-guide .",[1],"ifont-closed{bottom:",[0,-30],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-share-guide .",[1],"dialog-hd{display:flex;position:absolute;top:",[0,-136],"}\n.",[1],"pop-share-guide .",[1],"dialog-hd .",[1],"avatar{background:url(\x22https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png\x22) no-repeat;background-size:100% 100%;border:2px solid #fff;border-radius:50%;height:",[0,88],";width:",[0,88],"}\n.",[1],"pop-share-guide .",[1],"dialog-hd .",[1],"txt{background:url(\x22https://images3.c-ctrip.com/train/dulujie/bg_dialog1@3x.png\x22) no-repeat;background-size:100% 100%;color:#9a9ad0;font-size:",[0,28],";height:",[0,88],";line-height:",[0,88],";text-align:center;width:",[0,390],"}\n@-webkit-keyframes breathe{0%,100%{transform:scale(1)}\n50%{transform:scale(1.05)}\n}@-webkit-keyframes stretch{0%{transform:scale(1)}\n25%{transform:scale(1.7)}\n50%{transform:scale(1.24)}\n75%{transform:scale(1.3)}\n100%{transform:scale(1.24)}\n}@-webkit-keyframes bloom{0%{opacity:0;transform:scale(.2)}\n50%{opacity:1}\n100%{opacity:0;transform:scale(4)}\n}@-webkit-keyframes move{0%{transform:translateX(-100%)}\n100%{transform:translateX(200%)}\n}@-webkit-keyframes shake-base{0%{-webkit-transform:translate(0,0) rotate(0deg)}\n2%{-webkit-transform:translate(-.5px,1.5px) rotate(.5deg)}\n4%{-webkit-transform:translate(-.5px,1.5px) rotate(-.5deg)}\n6%{-webkit-transform:translate(-2.5px,-1.5px) rotate(.5deg)}\n8%{-webkit-transform:translate(-2.5px,-2.5px) rotate(-1.5deg)}\n10%{-webkit-transform:translate(1.5px,1.5px) rotate(-1.5deg)}\n12%{-webkit-transform:translate(-2.5px,-.5px) rotate(-.5deg)}\n14%{-webkit-transform:translate(1.5px,-2.5px) rotate(-.5deg)}\n16%{-webkit-transform:translate(.5px,1.5px) rotate(.5deg)}\n18%{-webkit-transform:translate(-2.5px,-.5px) rotate(.5deg)}\n20%{-webkit-transform:translate(-.5px,-.5px) rotate(-1.5deg)}\n22%{-webkit-transform:translate(-2.5px,-1.5px) rotate(-1.5deg)}\n24%{-webkit-transform:translate(-1.5px,-2.5px) rotate(-1.5deg)}\n26%{-webkit-transform:translate(.5px,-.5px) rotate(-1.5deg)}\n28%{-webkit-transform:translate(-.5px,-1.5px) rotate(-.5deg)}\n30%{-webkit-transform:translate(-2.5px,1.5px) rotate(.5deg)}\n32%{-webkit-transform:translate(-2.5px,-2.5px) rotate(-.5deg)}\n34%{-webkit-transform:translate(-1.5px,.5px) rotate(-1.5deg)}\n36%{-webkit-transform:translate(1.5px,-1.5px) rotate(-1.5deg)}\n38%{-webkit-transform:translate(.5px,-.5px) rotate(-.5deg)}\n40%{-webkit-transform:translate(-.5px,.5px) rotate(.5deg)}\n42%{-webkit-transform:translate(.5px,-2.5px) rotate(-.5deg)}\n44%{-webkit-transform:translate(.5px,-2.5px) rotate(-.5deg)}\n46%{-webkit-transform:translate(-1.5px,1.5px) rotate(-1.5deg)}\n48%{-webkit-transform:translate(.5px,-2.5px) rotate(-.5deg)}\n50%{-webkit-transform:translate(-1.5px,-.5px) rotate(-1.5deg)}\n52%{-webkit-transform:translate(-2.5px,-.5px) rotate(-1.5deg)}\n54%{-webkit-transform:translate(1.5px,.5px) rotate(-1.5deg)}\n56%{-webkit-transform:translate(.5px,.5px) rotate(-1.5deg)}\n58%{-webkit-transform:translate(.5px,1.5px) rotate(-.5deg)}\n60%{-webkit-transform:translate(-.5px,-2.5px) rotate(-.5deg)}\n62%{-webkit-transform:translate(-2.5px,-1.5px) rotate(-.5deg)}\n64%{-webkit-transform:translate(-1.5px,.5px) rotate(.5deg)}\n66%{-webkit-transform:translate(.5px,-.5px) rotate(-1.5deg)}\n68%{-webkit-transform:translate(-1.5px,-.5px) rotate(-1.5deg)}\n70%{-webkit-transform:translate(-.5px,-2.5px) rotate(-1.5deg)}\n72%{-webkit-transform:translate(-2.5px,-.5px) rotate(-1.5deg)}\n74%{-webkit-transform:translate(-2.5px,.5px) rotate(.5deg)}\n76%{-webkit-transform:translate(1.5px,-1.5px) rotate(-1.5deg)}\n78%{-webkit-transform:translate(1.5px,-2.5px) rotate(.5deg)}\n80%{-webkit-transform:translate(-2.5px,-2.5px) rotate(-.5deg)}\n82%{-webkit-transform:translate(-2.5px,-1.5px) rotate(.5deg)}\n84%{-webkit-transform:translate(.5px,-2.5px) rotate(-.5deg)}\n86%{-webkit-transform:translate(-2.5px,.5px) rotate(-.5deg)}\n88%{-webkit-transform:translate(-2.5px,-.5px) rotate(-.5deg)}\n90%{-webkit-transform:translate(-1.5px,-1.5px) rotate(-1.5deg)}\n92%{-webkit-transform:translate(-.5px,-1.5px) rotate(-.5deg)}\n94%{-webkit-transform:translate(.5px,-.5px) rotate(-.5deg)}\n96%{-webkit-transform:translate(-2.5px,-2.5px) rotate(.5deg)}\n98%{-webkit-transform:translate(-.5px,1.5px) rotate(-.5deg)}\n}.",[1],"assist-task-container{background:#fff;border-radius:6px;box-shadow:0 0 20px 0 rgba(0,0,0,.07);box-sizing:border-box;margin:",[0,24]," auto 0;width:",[0,686],"}\n.",[1],"assist-task-container-connct{padding-top:",[0,15],"}\n.",[1],"assist-task-connect{background:url(https://images3.c-ctrip.com/train/2022/app/8.55/zengzhang/zhuli/0506/lianjie.png) no-repeat;background-size:100% 100%;box-sizing:border-box;height:",[0,60],";left:50%;margin-top:",[0,-17],";position:absolute;transform:translateX(-50%);width:",[0,600],";z-index:11}\n.",[1],"task-title{display:flex;flex-direction:row;padding:",[0,20]," 0 ",[0,30],"}\n.",[1],"assist-task-container .",[1],"assist-task-title{background:url(https://images3.c-ctrip.com/train/2022/app/8.55/zengzhang/zhuli/0506/bt-renwu.png) no-repeat;background-size:100% 100%;height:",[0,32],";margin-left:",[0,30],";width:",[0,128],"}\n.",[1],"assist-task-container .",[1],"assist-task-container-question{background:url(https://images3.c-ctrip.com/train/2022/app/8.55/zengzhang/zhuli/ic-wenhao.png) no-repeat;background-size:100% 100%;height:",[0,28],";margin-left:",[0,5],";width:",[0,28],"}\n.",[1],"task-receive-pop .",[1],"pop-mid-box{padding-bottom:0}\n.",[1],"activity-box .",[1],"title-bar{align-items:center;display:flex;justify-content:space-between}\n.",[1],"activity-box .",[1],"detail-btn{color:#666;font-size:",[0,24],";padding-right:",[0,32],"}\n.",[1],"activity-box .",[1],"detail-btn .",[1],"ifont-arr{color:#ccc;font-size:",[0,20],";margin:-2px 0 0 ",[0,8],";transform:rotate(0)}\n.",[1],"wx-reshare .",[1],"ticket-box-container{display:flex;justify-content:space-between;padding:",[0,24]," ",[0,32]," ",[0,20],"}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-stamp{background:url(https://images3.c-ctrip.com/train/2022/app/8.52/zengzhang/ercifenx/yilingqu@3x.png)no-repeat;background-size:contain;height:",[0,72],";position:absolute;right:0;top:0;width:",[0,84],"}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-box{background:url(https://images3.c-ctrip.com/train/2022/app/8.53/zengzhang/zengzhang/quan_bg@3x.png)no-repeat;background-size:contain;color:#ff5a75;display:flex;height:60px;justify-content:space-between;position:relative;width:100px}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-box.",[1],"gray{background:url(https://images3.c-ctrip.com/train/2022/app/8.52/zengzhang/ercifenx/quan-huise@3x.png)no-repeat;background-size:contain;color:#aaa}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-detail{align-items:center;display:flex;flex-direction:column;justify-content:center;width:100%}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-tips{background:hsla(4,91%,87%,.49);border-radius:8px 0 8px 0;display:inline-block;font-family:PingFangSC-Semibold;font-size:",[0,14],";font-weight:600;left:0;padding:",[0,2]," ",[0,8]," ",[0,4],";position:absolute;top:0}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-box.",[1],"gray .",[1],"ticket-tips{background-color:#ddd}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-price{font-family:PingFangSC-Medium;font-size:",[0,18],";font-weight:500}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-price .",[1],"num{font-family:PingFangSC-Semibold;font-size:",[0,52],";font-weight:600;line-height:",[0,52],"}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-name{font-family:PingFangSC-Medium;font-size:",[0,18],";font-weight:500}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-btn{align-items:center;background-color:initial;color:#ff5a75;display:flex;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;justify-content:center;width:30%;writing-mode:vertical-rl}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-btn wx-text{letter-spacing:",[0,10],";text-indent:",[0,10],"}\n.",[1],"wx-reshare .",[1],"invite-progress{padding:0 ",[0,32],"}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-dot{background:#ddd;border-radius:50%;height:",[0,14],";width:",[0,14],"}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-dot-back{align-items:center;display:flex;height:",[0,30],";justify-content:center;margin-bottom:",[0,8],";width:",[0,30],"}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-dot-back.",[1],"orange{background-color:rgba(255,119,0,.2);border-radius:50%}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-dot-back.",[1],"orange .",[1],"progress-target-dot{background-color:#f70}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target{display:flex;justify-content:space-around;position:relative}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-box{align-items:center;display:flex;flex-direction:column}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-desc{color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-stick-container{display:flex;position:absolute;top:",[0,14],";width:65%}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-stick{background:#ddd;border-radius:1px 1px 1px 1px;height:1px;width:100%;z-index:3}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-stick.",[1],"orange{background-color:#f70;z-index:4}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-dot-wrapper{background-color:#fff;height:",[0,30],";width:",[0,34],";z-index:5}\n.",[1],"pop-jiasu-super-box{left:50%;position:fixed;top:50%;transform:translate(-50%,-56%);width:",[0,650],"}\n.",[1],"pop-jiasu-super-box .",[1],"img-top{height:",[0,240],";margin-bottom:",[0,-10],";width:",[0,650],"}\n.",[1],"pop-jiasu-super-box .",[1],"img-middle{height:",[0,540],";margin-bottom:",[0,-10],";width:",[0,650],"}\n.",[1],"pop-jiasu-super-box .",[1],"img-botm{background-image:url(https://images3.c-ctrip.com/train/2023/zengzhang/v8.60/zhuli/img-botm.png);background-repeat:no-repeat;background-size:cover;border-radius:none;height:",[0,200],";width:",[0,650],"}\n.",[1],"jiasu-super-txt{left:",[0,40],";position:absolute;top:10%}\n.",[1],"jiasu-super-txt .",[1],"tit{color:#000;font-size:",[0,40],";font-weight:600}\n.",[1],"jiasu-super-txt .",[1],"tblue{color:#ffe28d;margin:0 ",[0,8],"}\n.",[1],"super-subtit{color:#000;font-size:",[0,30],";font-weight:400}\n.",[1],"calendar-new{background:url(https://images3.c-ctrip.com/train/2023/yingxiao/20230322-ctrip-51-calendar/duanwu/img-bj.png) no-repeat;background-size:100% 100%;border-radius:",[0,17],";height:",[0,188],";margin:",[0,16]," auto;position:relative;width:",[0,686],"}\n.",[1],"calendar-new .",[1],"hd{align-items:center;box-sizing:border-box;display:flex;height:",[0,54],";justify-content:space-between;padding:0 ",[0,24],"}\n.",[1],"calendar-new .",[1],"hd .",[1],"tit{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:600;line-height:",[0,56],";padding-left:",[0,8],"}\n.",[1],"calendar-new .",[1],"hd .",[1],"sub{align-items:center;color:#ff6500;color:#fff;display:flex;font-family:PingFangSC-Semibold;font-size:",[0,24],";font-weight:500;line-height:",[0,54],"}\n.",[1],"calendar-new .",[1],"hd .",[1],"sub .",[1],"ifont-arr{color:#fff;font-size:",[0,18],";margin-left:",[0,10],"}\n.",[1],"calendar-new .",[1],"bd{box-sizing:border-box;display:flex;gap:",[0,0],";justify-content:space-around;padding:0 ",[0,8],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont{align-items:center;display:flex;flex:none;flex-direction:column;padding-top:",[0,14],";position:relative;width:",[0,335],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box{align-items:center;display:flex;height:2.1rem;justify-content:center;margin-top:",[0,16],";pointer-events:none;text-align:center}\n.",[1],"calendar-new .",[1],"bd .",[1],"img,.",[1],"calendar-new .",[1],"bd .",[1],"img2{height:",[0,32],";pointer-events:none;transform:translateY(.02rem);width:unset}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"cont{align-items:center;display:flex;flex:none;flex-direction:column;gap:",[0,20],";height:100%;margin-top:",[0,28],";width:",[0,335],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"cont .",[1],"lunar{color:rgba(255,89,77,.62);font-size:",[0,24],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"date{align-items:center;color:rgba(0,137,102,.62);display:flex;font-size:",[0,26],";font-weight:500;gap:",[0,8],";margin-bottom:",[0,6],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"date .",[1],"m{align-items:center;background:#009e6a;border-radius:",[0,7.2],";color:#fff;display:flex;font-size:",[0,26],";font-weight:400;font-weight:600;height:",[0,38],";justify-content:center;text-align:center;width:",[0,48],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"txt{align-items:center;color:rgba(0,137,102,.8);display:flex;font-size:",[0,26],";font-weight:500;gap:",[0,8],";margin-bottom:",[0,6],"}\n.",[1],"train_rule{position:relative}\n.",[1],"train_rule__close{height:",[0,30],";left:",[0,20],";position:absolute;top:",[0,20],";width:",[0,30],"}\n.",[1],"train_rule__title{color:#333;font-family:PingFangSC-Medium;font-size:",[0,34],";line-height:1;padding:",[0,24]," 0;text-align:center}\n.",[1],"train_rule__tips{color:#333;font-family:PingFangSC-Regular;font-size:",[0,28],";max-height:",[0,600],";overflow-y:scroll;padding:0 ",[0,32]," ",[0,30],";text-align:left}\n.",[1],"train_rule__tips_h1{color:#333;font-family:PingFangSC-Medium;font-size:",[0,30],";line-height:1;margin-bottom:",[0,20],";text-align:left}\n.",[1],"calendar-desc{left:50%;position:absolute;transform:translate(-50%);transition:all 1s ease-in-out;white-space:nowrap}\n.",[1],"calendar-desc.",[1],"show{opacity:1}\n.",[1],"calendar-desc.",[1],"fade{opacity:0}\n.",[1],"pop-share-qrcode{left:50%;position:fixed;top:40%;transform:translate(-50%,-50%);z-index:3002}\n.",[1],"pop-share-qrcode-bd{box-sizing:border-box;padding:",[0,4]," ",[0,80]," ",[0,38]," ",[0,84],"}\n.",[1],"pop-share-qrcode .",[1],"info{color:#fff;font-size:",[0,26],";margin-top:",[0,-10],";text-align:center}\n.",[1],"pop-share-qrcode .",[1],"ifont-closed{bottom:",[0,-160],";color:#fff;font-size:",[0,64],";height:",[0,80],";left:50%;line-height:",[0,80],";position:absolute;text-align:center;transform:translateX(-50%);width:",[0,80],"}\n.",[1],"item-wrap3{justify-content:space-between}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"item-wrap3 .",[1],"item{flex:1;width:auto}\n.",[1],"pop-lottery{box-sizing:border-box;height:362px;left:50%;position:fixed;top:45%;transform:translate(-50%,-50%);width:300px;z-index:1000}\n.",[1],"pop-lottery-city-swiper-container{height:130px;margin-bottom:16px;width:100%}\n.",[1],"pop-lottery .",[1],"assist-info{align-items:center;display:flex;flex-direction:column;justify-content:center;position:absolute;top:-20px;transform:translateY(-100%);width:300px}\n.",[1],"pop-lottery .",[1],"assist-info wx-image{height:26px!important;margin-bottom:4px}\n.",[1],"pop-lottery .",[1],"assist-info wx-text{color:#ccc;font-family:PingFangSC-Medium;font-size:14px;font-weight:500;letter-spacing:-.09px;line-height:20px}\n.",[1],"pop-lottery .",[1],"icon-closed{background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/icon-mid-closed.png) no-repeat;background-size:cover;bottom:-56px;height:32px;left:50%;position:absolute;transform:translateX(-50%);width:32px}\n.",[1],"pop-lottery .",[1],"blind-box-background{background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/pop-mid-bg.png);background-size:100% 100%;border-radius:24px;height:100%;position:absolute;width:100%;z-index:-1}\n.",[1],"pop-mid-hd{align-items:center;display:flex;flex-direction:column;padding-top:18px}\n.",[1],"pop-mid-hd .",[1],"logo{background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/logo-ctrip.png);background-size:cover;height:24px;width:125px}\n.",[1],"pop-mid-hd .",[1],"tit{font-family:heavytit;height:28px;margin-top:12px}\n.",[1],"pop-mid-hd wx-image{height:28px!important;width:300px!important}\n.",[1],"pop-mid-hd .",[1],"tit wx-span{margin:0 2px}\n.",[1],"pop-mid-hd .",[1],"txt{align-items:center;color:#111;display:flex;font-family:PingFangSC-Semibold;font-size:14px;font-weight:600;justify-content:center;letter-spacing:.16px;line-height:20px;margin-top:6px;position:relative;z-index:3}\n.",[1],"pop-mid-hd .",[1],"txt .",[1],"tred{color:#f51a0b;margin:0 6px;position:relative}\n.",[1],"pop-mid-hd .",[1],"txt .",[1],"tred::before{background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/icon-quan.png);background-size:cover;content:\x22\x22;height:22px;left:50%;position:absolute;top:-1px;transform:translateX(-50%);width:32px}\n.",[1],"pop-mid-hd .",[1],"txt .",[1],"ifont-qus{color:#006ff6;font-size:13px;margin-left:3px}\n.",[1],"pop-mid-hd .",[1],"txt .",[1],"icon-zeng{background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/icon-zeng.png);background-size:cover;height:20px;margin-right:2px;width:20px}\n.",[1],"pop-mid-botm{background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/pop-mid-botm.png)no-repeat;background-size:100% 170px;border-radius:0 0 24px 24px;box-sizing:border-box;padding:20px;position:relative;width:300px}\n.",[1],"pop-mid-botm .",[1],"txt{margin:-4px 0 12px;text-align:center}\n.",[1],"pop-mid-botm .",[1],"btn-submit{background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/btn-big.png);background-size:cover;border-radius:12px;height:48px;overflow:hidden;position:relative;transform:translateZ(0);width:260px}\n.",[1],"pop-mid-botm .",[1],"btn-submit .",[1],"tit{align-items:center;display:flex;height:100%}\n.",[1],"pop-mid-botm .",[1],"btn-submit wx-image{height:20px}\n.",[1],"pop-mid-botm .",[1],"btn-submit .",[1],"icon-light{animation:lightMove 1.5s linear 1.2s infinite;background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/btn-light.png);background-size:cover;height:48px;left:-128px;position:absolute;top:0;width:128px}\n.",[1],"pop-mid-botm .",[1],"tag{background:linear-gradient(90deg,#ffc023,#ff0076);border:1px solid #fff;border-radius:17px 17px 0;color:#fff;font-size:11px;font-weight:600;height:17px;line-height:17px;padding:0 4px 0 8px;position:absolute;right:19px;top:11px;z-index:3}\n.",[1],"pop-mid-botm .",[1],"tag::after{background:url(https://images3.c-ctrip.com/train/activity/20230724-ctrip-PointBlindBox/btn-tag-after.png);background-size:cover;bottom:-12px;content:\x22\x22;height:12px;position:absolute;right:-1px;width:10px}\n.",[1],"pop-mid-botm .",[1],"info{margin-top:14px;text-align:center}\n.",[1],"pop-mid-botm .",[1],"info .",[1],"ifont-arr{font-size:11px;margin-left:6px}\n.",[1],"pop-mid-botm .",[1],"lottie-hand{height:72px;margin-top:-36px;pointer-events:none;position:absolute;right:0;width:72px}\n.",[1],"pop-lottery-city{display:flex;margin:20px 16px 0;white-space:nowrap}\n.",[1],"pop-lottery-city wx-li{display:inline-block;height:130px;margin-right:8px;position:relative;width:84px}\n.",[1],"pop-lottery-city wx-li:last-child{margin-right:0}\n.",[1],"pop-lottery-city .",[1],"img{border-radius:0 0 14px 14px;height:130px;width:84px}\n.",[1],"pop-lottery-city .",[1],"tag{align-items:center;bottom:0;box-sizing:border-box;color:#fff;display:flex;flex-direction:column;height:56px;left:0;padding-top:8px;position:absolute;width:84px}\n.",[1],"pop-lottery-city .",[1],"tag .",[1],"tit{font-family:heavytit;font-size:17px;font-weight:600;line-height:22px;position:relative;z-index:2}\n.",[1],"pop-lottery-city .",[1],"tag .",[1],"txt{font-size:11px;font-weight:500;line-height:14px;margin-top:2px;position:relative;z-index:2}\n.",[1],"pop-lottery-city .",[1],"tag .",[1],"img{border-radius:20px 20px 14px 14px;height:56px;left:0;position:absolute;top:0;width:84px}\n.",[1],"toolbar-after-assist{background:#fff;border-radius:8px;box-shadow:0 0 ",[0,40]," 0 rgba(0,0,0,.07);box-sizing:border-box;height:",[0,158],";margin:",[0,16]," auto 0;padding:",[0,16]," ",[0,24]," ",[0,32],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"toolbar-list::-webkit-scrollbar{display:none}\n.",[1],"toolbar-after-assist .",[1],"toolbar-item-list{display:-webkit-flex;display:flex;height:",[0,110],"}\n.",[1],"toolbar-after-assist .",[1],"toolbar-item{flex:none;height:",[0,110],";margin-right:",[0,26],";position:relative;width:",[0,106],"}\n.",[1],"toolbar-item-list-flex .",[1],"toolbar-item{flex:1}\n.",[1],"toolbar-after-assist .",[1],"toolbar-img{height:",[0,52],";left:50%;position:absolute;top:",[0,16],";transform:translateX(-50%);width:",[0,52],"}\n.",[1],"toolbar-after-assist .",[1],"point{background-color:#f60;border:",[0,2]," solid #fff;border-radius:50%;height:",[0,10],";left:",[0,62],";position:absolute;top:",[0,18],";width:",[0,10],"}\n.",[1],"toolbar-after-assist .",[1],"toolbar-tag{background:#f60;border:1px solid #fff;border-radius:",[0,40],";box-sizing:border-box;color:#fff;font-size:",[0,20],";font-weight:500;left:",[0,60],";line-height:",[0,26],";padding:",[0,2]," ",[0,10],";position:absolute;top:",[0,0],";white-space:nowrap}\n.",[1],"toolbar-after-assist .",[1],"toolbar-tag .",[1],"frag{height:",[0,12],";left:",[0,5],";position:absolute;top:",[0,24],";width:",[0,12],"}\n.",[1],"toolbar-after-assist .",[1],"toolbar-tag .",[1],"tit{position:relative;z-index:1}\n.",[1],"toolbar-after-assist .",[1],"toolbar-name{bottom:0;font-size:",[0,24],";font-weight:400;height:",[0,30],";left:50%;line-height:",[0,30],";position:absolute;text-align:center;transform:translateX(-50%);width:120%}\n.",[1],"gain-afass{border-radius:8px;box-shadow:inset 0 0 15px 0 hsla(0,100%,87%,.3);height:",[0,270],";margin-bottom:",[0,40],";position:relative;width:",[0,622],"}\n.",[1],"gain-afass-loss{background:linear-gradient(-241.49deg,#ffefe5 2.99%,#fff3dd 90.77%);background-image:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/bg-liushi.png);background-size:100% 100%}\n.",[1],"gain-afass-new{background:linear-gradient(-180deg,#ffe9eb,#ffbcbc);background-image:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/bg-xinke.png);background-size:100% 100%}\n.",[1],"gain-afass-list{bottom:",[0,16],";height:",[0,178],";position:absolute;width:100%}\n.",[1],"gain-afass-flex .",[1],"gain-afass-item{flex:1}\n.",[1],"gain-afass-flex{padding-right:",[0,8],"}\n.",[1],"gain-afass-item-list{display:-webkit-flex;display:flex;margin-top:",[0,20],";padding-left:",[0,16],";padding-right:",[0,8],";width:fit-content}\n.",[1],"gain-afass-item{background:linear-gradient(0deg,#fff,#fff8f4);border-radius:6px;flex:none;height:",[0,160],";margin-right:",[0,8],";position:relative;text-align:center;width:",[0,180],"}\n.",[1],"gain-afass-item .",[1],"title{color:#333;font-size:",[0,28],";font-weight:600;height:",[0,36],";letter-spacing:0;line-height:",[0,36],";margin-top:",[0,70],"}\n.",[1],"gain-afass-item .",[1],"desc{color:#333;font-size:",[0,24],";font-weight:400;height:",[0,30],";letter-spacing:0;line-height:",[0,30],";margin-top:",[0,4],"}\n.",[1],"gain-afass-item .",[1],"icon{height:",[0,90],";left:50%;position:absolute;top:",[0,-20],";transform:translateX(-50%);width:",[0,90],"}\n.",[1],"gain-afass .",[1],"tit{align-items:flex-end;display:flex;padding-left:",[0,16],";padding-top:",[0,18],";text-indent:",[0,8],"}\n.",[1],"gain-afass .",[1],"tit .",[1],"price{font-size:",[0,50],";font-weight:500;line-height:",[0,40],"}\n.",[1],"gain-afass-new .",[1],"tit .",[1],"price{color:#f73452}\n.",[1],"gain-afass-loss .",[1],"tit .",[1],"price{color:#f60}\n.",[1],"gain-afass .",[1],"tit wx-image{height:",[0,34],";width:",[0,168],"}\n.",[1],"gain-afass-new .",[1],"tit .",[1],"ifont-qus{color:#f73452;font-size:",[0,32],"}\n.",[1],"gain-afass-loss .",[1],"tit .",[1],"ifont-qus{color:#f60;font-size:",[0,32],"}\n.",[1],"pop-lottery .",[1],"special-arm-background{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/pop/%E7%89%B9%E7%A7%8D%E5%85%B5.png);background-size:100% 100%;border-radius:24px;height:100%;position:absolute;width:100%;z-index:-1}\n.",[1],"calendar{border-radius:",[0,24],";border-radius:6px;box-sizing:border-box;width:",[0,686],";z-index:10}\n.",[1],"calendar,.",[1],"calendar-container{background:#fff;position:relative}\n.",[1],"calendar-container{align-self:center;border-radius:",[0,24],";height:",[0,174],"}\n.",[1],"calendar-icon{height:",[0,98],";left:",[0,0],";position:absolute;top:",[0,0],";width:",[0,144],"}\n.",[1],"calendar-line{height:",[0,2],";left:",[0,32],";position:absolute;top:",[0,108],";width:",[0,427],"}\n.",[1],"calendar-bg{height:",[0,174],";position:absolute;right:",[0,0],";top:",[0,0],";width:",[0,348],"}\n.",[1],"calendar-title1{left:",[0,132],";left:",[0,140],";width:",[0,60],"}\n.",[1],"calendar-title1,.",[1],"calendar-title2{height:",[0,32],";position:absolute;top:",[0,24],"}\n.",[1],"calendar-title2{left:",[0,200],";width:",[0,90],"}\n.",[1],"calendar-title3{height:",[0,32],";left:",[0,318],";position:absolute;top:",[0,24],";width:",[0,120],"}\n.",[1],"sell-title1-chunjie,.",[1],"sell-title1-chunyun,.",[1],"sell-title1-chuxi{height:",[0,32],";left:",[0,140],";position:absolute;top:",[0,24],";width:",[0,60],"}\n.",[1],"sell-title1-zhengyue{left:",[0,140],";width:",[0,118],"}\n.",[1],"sell-title1-zhengyue,.",[1],"sell-title2{height:",[0,32],";position:absolute;top:",[0,24],"}\n.",[1],"sell-title2{left:",[0,200],";width:",[0,90],"}\n.",[1],"sell-title2-zhengyue{left:",[0,260],"}\n.",[1],"sell-title3{height:",[0,32],";left:",[0,290],";position:absolute;top:",[0,24],";width:",[0,138],"}\n.",[1],"sell-title3-zhengyue{left:",[0,350],"}\n.",[1],"sell-title3-yks{width:",[0,102],"}\n.",[1],"calendar-day{font-size:",[0,34],";font-weight:800;left:",[0,290],";letter-spacing:",[0,-.2],";line-height:",[0,34],";position:absolute;text-align:center;top:",[0,22],";white-space:nowrap;width:",[0,30],"}\n.",[1],"calendar-text1{left:",[0,32],"}\n.",[1],"calendar-text1,.",[1],"calendar-text2{font-family:PingFang SC,sans-serif;font-size:",[0,24],";font-weight:400;line-height:",[0,30],";position:absolute;text-align:right;top:",[0,124],";white-space:nowrap}\n.",[1],"calendar-text2{left:",[0,268],"}\n.",[1],"calendar-month{font-family:PingFang SC,sans-serif;font-size:",[0,24],";font-weight:400;left:",[0,198],";line-height:",[0,30],";position:absolute;text-align:right;top:",[0,124],";white-space:nowrap}\n.",[1],"calendar-month-box{left:",[0,156],"}\n.",[1],"calendar-day-box,.",[1],"calendar-month-box{align-items:center;border-radius:",[0,6],";box-sizing:border-box;display:flex;height:",[0,30],";justify-content:center;padding:",[0,4],";position:absolute;top:",[0,124],";width:",[0,38],"}\n.",[1],"calendar-day-box{left:",[0,226],"}\n.",[1],"sell-month-box{left:",[0,252],"}\n.",[1],"sell-day-box,.",[1],"sell-month-box{align-items:center;border-radius:",[0,6],";display:flex;height:",[0,30],";justify-content:center;padding:",[0,4],";position:absolute;top:",[0,20],";width:",[0,42],"}\n.",[1],"sell-day-box{left:",[0,334],"}\n.",[1],"calendar-day-text,.",[1],"calendar-month-text{font-family:TRIPNUMBER-BOLD,sans-serif;font-size:",[0,22],";font-weight:800;line-height:",[0,24],";white-space:nowrap}\n.",[1],"calendar-lunbo{font-family:PingFang SC,sans-serif;font-size:",[0,24],";font-weight:400;left:",[0,140],";line-height:",[0,30],";position:absolute;text-align:left;top:",[0,62],";white-space:nowrap}\n.",[1],"calendar-btn{align-items:center;border-radius:",[0,12],";display:flex;height:",[0,40],";justify-content:center;padding:",[0,12],";position:absolute;right:",[0,32],";top:",[0,26],";width:",[0,126],"}\n.",[1],"calendar-btn-text{color:#fff;font-family:PingFang SC,sans-serif;font-size:",[0,26],";font-weight:500;white-space:nowrap}\n.",[1],"pop-lottery .",[1],"special-arm-btn{height:52px;left:50%;position:absolute;top:314px;transform:translateX(-50%);width:209px}\n.",[1],"pop-lottery .",[1],"replace-seat-background{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/sept/zhuli/pop/pop_%E5%9C%A8%E7%BA%BF%E6%8D%A2%E5%BA%A7@3x.png);background-size:100% 100%;border-radius:24px;height:100%;position:absolute;width:100%;z-index:-1}\n.",[1],"pop-lottery .",[1],"replace-seat-btn{height:48px;left:50%;position:absolute;top:312px;transform:translateX(-50%);width:250px}\n",[2,"./pages/train/common/numberFont.wxss"],"wx-button,wx-image,wx-input,wx-map,wx-navigator,body,wx-scroll-view,wx-swiper,wx-text,wx-textarea,wx-video,wx-view{background-origin:border-box;box-sizing:border-box;isolation:isolate;position:relative}\nwx-button{border:none}\nbody{background:#fff;display:flex;flex-direction:column;height:100vh}\n.",[1],"fr{float:right}\n.",[1],"scroll-wrap{display:flex;flex:1;flex-direction:column;overflow:auto;width:100%}\nwx-button::after{border:none}\n.",[1],"scroll-wrap .",[1],"fixbg{left:0;position:absolute;right:0;top:0}\n.",[1],"scroll-wrap .",[1],"jiasu-top-box .",[1],"jifen-link{z-index:1}\n.",[1],"preFeat .",[1],"jiasu-tick{bottom:",[0,140],";box-sizing:border-box;height:",[0,180],";left:50%;margin-left:",[0,-240],";padding:",[0,75]," 0 0 ",[0,40],";position:absolute;width:",[0,480],";z-index:10}\n.",[1],"preFeat .",[1],"jiasu-tick wx-text{color:rgba(6,40,85,.24);font-size:",[0,32],";margin-top:",[0,30],"}\n.",[1],"preFeat .",[1],"jiasu-tick .",[1],"l{margin:",[0,10]," 0}\n.",[1],"preFeat .",[1],"jiasu-tick .",[1],"city{color:rgba(6,40,85,.5);font-size:",[0,32],";font-weight:600;margin:0 ",[0,24],";position:relative}\n.",[1],"jiasu-tick .",[1],"city::after,.",[1],"preFeat .",[1],"jiasu-tick .",[1],"city::before{border-color:rgba(6,40,85,.24);border-style:solid;content:\x22\x22;height:",[0,20],";position:absolute;width:",[0,7],"}\n.",[1],"preFeat .",[1],"jiasu-tick .",[1],"city::before{border-width:",[0,4]," 0 0 ",[0,4],";content:\x22「\x22;left:",[0,-15],";top:0}\n.",[1],"preFeat .",[1],"jiasu-tick .",[1],"city::after{border-width:0 ",[0,4]," ",[0,4]," 0;bottom:0;content:\x22」\x22;right:",[0,-15],"}\n.",[1],"preFeat .",[1],"jiasu-tag{background:-webkit-linear-gradient(-45deg,#f77668,#ed4137);border-radius:",[0,20]," ",[0,20]," ",[0,20]," 0;color:#fff!important;font-size:",[0,20],";height:",[0,40],";line-height:",[0,40],";padding:0 ",[0,10],";position:absolute;right:",[0,38],";top:",[0,-8],"}\n.",[1],"preFeat .",[1],"cashback-tag{background:url(https://images3.c-ctrip.com/train/applets/8.17/ic_tag@3x.png) no-repeat;background-size:100% 100%;box-sizing:border-box;color:#fff;font-size:",[0,22],";height:",[0,56],";line-height:",[0,44],";padding-left:",[0,30],";position:absolute;right:",[0,94],";text-align:center;top:",[0,-20],";width:",[0,170],"}\n.",[1],"jiasu-mask-wrap{height:100%;position:absolute;width:100%;z-index:960}\n.",[1],"scroll-wrap .",[1],"jiasu-mask{background:rgba(0,0,0,.7);border-radius:0;height:",[0,10000],";position:absolute;width:100%;z-index:960}\n.",[1],"jiasu-mask.",[1],"canClick{pointer-events:none}\n.",[1],"scroll-wrap .",[1],"jiasu-pop-box{position:absolute}\n.",[1],"jiasu-pop-box{height:",[0,720],";left:50%;position:fixed;top:50%;transform:translate(-50%,-52%);width:",[0,750],";z-index:1000}\n.",[1],"fuxing-halo-shadow{animation:bloom 1.2s linear .9s forwards;background:url(\x22https://images3.c-ctrip.com/train/2021/xiaochengxu/8.35/dh-yuanhuan.png\x22) no-repeat;background-size:100% 100%;height:",[0,750],";left:0;opacity:0;pointer-events:none;position:fixed;top:0;width:100%;z-index:1000}\n.",[1],"jiasu-pop-box .",[1],"img-bg{height:",[0,720],";left:0;position:absolute;top:0;width:",[0,750],"}\n.",[1],"jiasu-pop-box .",[1],"img-bg.",[1],"btn{height:",[0,866],"}\n.",[1],"jiasu-pop-box .",[1],"img-bg.",[1],"nobtn{height:",[0,830],"}\n.",[1],"jiasu-pop-box .",[1],"btn.",[1],"yellow{background:url(https://images3.c-ctrip.com/train/dulujie/bt-1.png) no-repeat;background-size:100% 100%;height:",[0,196],";position:absolute;top:",[0,560],";width:100%}\n.",[1],"jiasu-pop-box .",[1],"received-text{align-items:center;color:#fff;display:flex;flex-direction:row;font-size:",[0,28],";font-weight:600;left:50%;position:absolute;top:",[0,620],";transform:translateX(-50%)}\n.",[1],"jiasu-pop-box .",[1],"ifont-arr{font-size:",[0,20],";margin-left:",[0,6],"}\n.",[1],"jiasu-pop-box .",[1],"ifont-closed{bottom:",[0,-144],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"jiasu-pop-hd .",[1],"img-poptop{display:block;height:",[0,270],";width:",[0,570],"}\n.",[1],"jiasu-pop-bd{height:",[0,400],";margin:",[0,236]," auto 0;position:relative;width:",[0,580],";z-index:2}\n.",[1],"jiasu-tunetable-item-flex{display:flex;flex-direction:row;flex-wrap:wrap;height:100%}\n.",[1],"jiasu-tunetable-block{box-sizing:border-box;height:",[0,342],";margin:0 auto;padding:",[0,54]," ",[0,60]," ",[0,70],";position:relative;text-align:center;width:",[0,562],"}\n.",[1],"jiasu-tunetable-block .",[1],"img-choujiang{height:",[0,342],";left:0;position:absolute;top:0;width:",[0,562],"}\n.",[1],"jiasu-tunetable-block .",[1],"item{box-sizing:border-box;flex:1;flex-basis:",[0,142],";font-size:",[0,24],";height:",[0,104],";margin:0 ",[0,4]," ",[0,4]," 0;padding-top:",[0,10],";width:",[0,142],";z-index:3}\n.",[1],"skyline-ymid{top:50%!important;transform:translateY(-50%)!important}\n.",[1],"jiasu-tunetxt{color:#fff;font-size:",[0,28],";height:",[0,40],";position:relative;text-align:center}\n.",[1],"jiasu-tunetxt wx-text{color:#ffe28d;margin:0 ",[0,6],";position:absolute;width:100%}\n.",[1],"jiasu-tunetxt wx-span.",[1],"tgold,.",[1],"jiasu-tunetxt wx-text.",[1],"tgold{color:#d39c4c}\n.",[1],"beam{animation:move .5s linear 4s forwards;background:url(\x22https://images3.c-ctrip.com/train/2021/xiaochengxu/8.35/dh-guangshu.png\x22) no-repeat;background-size:100% 100%;height:",[0,186],";left:-100%;position:absolute;top:",[0,170],";width:",[0,750],";z-index:1}\n.",[1],"jiasu-btn-box .",[1],"btn-cancel{background:#fff;border:1px solid #19a0f0;box-shadow:none;color:#19a0f0;margin-top:",[0,24],"}\n.",[1],"jiasu-btn-box .",[1],"btn-cancel_hover{background:rgba(0,0,0,.1)}\n.",[1],"pop-foot-friend{background:#fff;bottom:0;left:0;overflow:hidden;position:fixed;right:0;text-align:center;z-index:1000}\n.",[1],"pop-foot-friend .",[1],"tit{font-size:",[0,32],";margin:1rem 0}\n.",[1],"pop-foot-friend .",[1],"share-box{display:-webkit-box;display:-webkit-flex;display:flex;flex-direction:row;margin:1.5rem .75rem 1.1rem}\n.",[1],"pop-foot-friend .",[1],"share-box .",[1],"item{-webkit-box-flex:1;-webkit-flex:1;flex:1}\n.",[1],"jiasu-btn-line .",[1],"btn-go{background-repeat:no-repeat;background-size:100% ",[0,104],";border-radius:",[0,104],";color:#fff;font-size:",[0,40],";font-weight:600;height:",[0,104],";line-height:",[0,104],";width:100%}\n.",[1],"jiasu-btn .",[1],"btn-go.",[1],"minsu-task-btn{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,40],";font-weight:600}\n.",[1],"jiasu-btn .",[1],"minsu-task-btn-tag{background:linear-gradient(-90deg,#f70,#ffa50a);border-radius:14px 18px 18px 0;color:#fff;content:\x22 \x22;font-family:PingFangSC-Medium;font-size:",[0,20],";font-weight:500;line-height:",[0,28],";padding:",[0,4]," ",[0,12],";position:absolute;right:0;transform:translateY(-50%);z-index:1}\n.",[1],"red-book-btn-box{margin-top:",[0,20],"}\n.",[1],"redBook-rec-btn-tag{top:",[0,14],"}\n.",[1],"jiasu-btn .",[1],"redbook-task-btn{font-size:",[0,34],";font-weight:500;line-height:",[0,80],"}\n.",[1],"jiasu-btn .",[1],"redbook-task-btn .",[1],"redbook-task-btn-tag{color:#fff;font-family:PingFangSC-Regular;font-size:",[0,22],";font-weight:400;height:",[0,30],";line-height:",[0,0],";margin-top:",[0,-2],"}\n.",[1],"jiasu-btn-line .",[1],"btn-line-go{background:#fff;border:1px solid #19a0f0;border-radius:",[0,70],";color:#40a8f9;font-size:",[0,40],";font-weight:600;height:",[0,104],";line-height:1;margin-top:",[0,20],";padding:",[0,18]," 0;position:relative}\n.",[1],"jiasu-btn-line .",[1],"btn-line-go wx-text{display:block;font-size:",[0,22],";font-weight:400;margin-top:",[0,32],";position:absolute}\n.",[1],"jiasu-btn-line .",[1],"tag-date{background:#ed4b57;border-radius:",[0,46]," ",[0,46]," ",[0,46]," 0;color:#fff;font-size:",[0,24],";height:",[0,46],";line-height:",[0,48],";padding:0 ",[0,25],";position:absolute;right:",[0,-40],";top:",[0,-22],"}\n.",[1],"jiasu-btn-line .",[1],"tag-coupon{background:#fff68f;border-radius:",[0,36]," ",[0,36]," ",[0,36]," 0;color:#be7240;font-size:",[0,20],";height:",[0,36],";line-height:",[0,36],";padding:0 ",[0,20],";position:absolute;right:",[0,-40],";top:",[0,-22],"}\n.",[1],"btn-go-big{background-repeat:no-repeat;background-size:100% ",[0,104],";border-radius:",[0,104],";color:#fff;font-size:",[0,40],";font-weight:600;height:",[0,104],";line-height:1;margin-top:",[0,0],";padding:",[0,18]," 0;width:100%}\n.",[1],"btn-go-big::after{border:0}\n.",[1],"btn-go-big wx-text{color:#fff;display:block;font-size:",[0,24],";font-weight:400;margin-top:",[0,10],"}\n.",[1],"jiasu-btn-box wx-button + wx-button,.",[1],"jiasu-btn-line wx-button + wx-button{margin-top:",[0,24],"}\n.",[1],"qp-white{background:#fff;border-radius:6px;box-shadow:0 ",[0,4]," ",[0,32]," rgba(6,34,130,.12);box-sizing:border-box;margin:",[0,-90]," auto 0;padding:",[0,32],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"qp-hd{align-items:center;display:flex;flex-direction:row;flex-flow:row wrap;margin-top:",[0,32],"}\n.",[1],"qp-white .",[1],"tit{font-size:",[0,32],";font-weight:600;line-height:",[0,32],"}\n.",[1],"qp-white .",[1],"txt{color:#999;flex:1;font-size:",[0,24],";text-align:right}\n.",[1],"qp-white .",[1],"txt .",[1],"torage{color:#ff6913;font-weight:600}\n.",[1],"qp-white .",[1],"txt-warn{color:#ff1313;font-size:",[0,24],";padding-top:",[0,20],";width:100%}\n.",[1],"qp-white .",[1],"btn-help{background:transparent;border:",[0,1]," solid #19a0f0;border-radius:",[0,54],";color:#19a0f0;float:right;font-size:",[0,26],";font-weight:400;height:",[0,54],";line-height:",[0,54],";padding:0;width:",[0,152],"}\n.",[1],"qp-white .",[1],"btn-help::after{border:0}\n.",[1],"qp-white .",[1],"btn-help_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"qp-white.",[1],"finish{font-size:",[0,30],";font-weight:600;padding-top:",[0,80],";text-align:center}\n.",[1],"qp-white.",[1],"finish .",[1],"suc{position:relative}\n.",[1],"qp-white.",[1],"finish .",[1],"suc::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/jiasu-suc.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,76],";left:50%;position:absolute;top:",[0,-54],";transform:translateX(-50%);width:",[0,616],"}\n.",[1],"qp-speed-stage{display:-webkit-box;display:-webkit-flex;display:flex;flex-direction:row;margin-top:",[0,40],"}\n.",[1],"qp-speed-stage .",[1],"item{-webkit-box-flex:2;color:#333;-webkit-flex:2;flex:2;font-size:",[0,24],";text-align:center}\n.",[1],"qp-speed-stage .",[1],"item:first-child{-webkit-box-flex:1;-webkit-flex:1;flex:1;text-align:left}\n.",[1],"qp-speed-stage .",[1],"item:last-child{-webkit-box-flex:1;-webkit-flex:1;flex:1;position:relative;text-align:right}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current{color:#fff;font-weight:600;position:relative}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current:first-child{margin:0 ",[0,20]," 0 ",[0,-20],";text-align:center}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current:last-child{line-height:",[0,36],";margin:0 ",[0,-20]," 0 ",[0,20],";text-align:center}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/speed-stage-cur.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,48],";left:50%;position:absolute;top:-1px;transform:translateX(-50%);width:",[0,72],";z-index:-1}\n.",[1],"qp-speed-stage .",[1],"item .",[1],"icon-vip{background-position:",[0,-160]," ",[0,-60],";position:absolute;right:",[0,6],";top:",[0,-30],"}\n.",[1],"qp-speed-stage .",[1],"item.",[1],"current .",[1],"icon-vip{background-position:",[0,-160]," ",[0,-90],"}\n.",[1],"qp-speed-line{background:#edf0f2;border-radius:",[0,20],";height:",[0,20],";margin-top:",[0,24],";overflow:hidden}\n.",[1],"qp-speed-line .",[1],"item{background-image:url(https://images3.c-ctrip.com/train/2024/zengzhang/1yue/skyline/jianbian.png);background-repeat:no-repeat;border-radius:",[0,2]," ",[0,20]," ",[0,20]," ",[0,2],";float:left;height:",[0,20],";position:relative}\n.",[1],"qp-speed-line .",[1],"item-background{background:url(https://pic.c-ctrip.com/train/wechat/robshare/speed-train.png) no-repeat;background-size:cover;height:",[0,20],";position:absolute;right:",[0,-18],";top:0;width:",[0,72],"}\n.",[1],"qp-speed-line-chunyun .",[1],"item{border-radius:",[0,20],"}\n.",[1],"qp-speed-line-chunyun{overflow:visible}\n.",[1],"jiasu-adimg{height:",[0,180],";width:",[0,686],"}\n.",[1],"jiasu-summerimg{height:",[0,230],";margin:",[0,40]," ",[0,50]," ",[0,50],";width:",[0,650],"}\n.",[1],"jiasu-btn-vip{position:relative}\n.",[1],"btn-vip{background:-webkit-linear-gradient(left,#ebc382,#d29b4b);border-radius:",[0,94],";color:#fff;font-size:",[0,36],";font-weight:600;height:",[0,94],";line-height:",[0,94],"}\n.",[1],"btn-vip::after{border:0}\n.",[1],"btn-vip_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"jiasu-btn-vip .",[1],"tag-vip{background:#fff;border:1px solid #d39c4c;border-radius:",[0,36]," ",[0,36]," ",[0,36]," 0;color:#d39c4c;font-size:",[0,20],";line-height:",[0,32],";padding:0 ",[0,12],";position:absolute;right:",[0,-16],";top:",[0,-20],"}\n.",[1],"fixed-collect{-webkit-animation:rock 2s linear .15s infinite;background:url(https://images3.c-ctrip.com/train/wechat/jiasu/fixed-collect2.png) no-repeat;background-size:cover;bottom:",[0,230],";height:",[0,174],";position:fixed;right:",[0,16],";width:",[0,154],";z-index:959}\n.",[1],"scroll-wrap .",[1],"subscribe-box{align-items:center;background:url(https://images3.c-ctrip.com/train/2021/xiaochengxu/8.37.4/xiaoxidingyue/xiaoxi_bar_image@3x.png) no-repeat;bottom:0;box-shadow:0 0 20px rgba(0,0,0,.07);display:flex;flex-direction:row;height:",[0,128],";position:absolute;width:100%;z-index:10}\n.",[1],"pop-mid,.",[1],"pop-mid-box{height:100%;position:absolute;width:100%;z-index:1000}\n.",[1],"pop-mid-bd{background:#fff;border-radius:",[0,12],";margin:0 ",[0,50],";position:relative}\n.",[1],"pop-friend-bd .",[1],"item{display:flex;flex-direction:row;line-height:",[0,80],";margin:",[0,24]," 0 ",[0,30],"}\n.",[1],"pop-jiasu-result{height:",[0,720],";left:50%;position:absolute;top:50%;transform:translate(-50%,-56%);width:",[0,750],"}\n.",[1],"pop-jiasu-result .",[1],"ifont-closed{bottom:",[0,-100],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"scroll-wrap .",[1],"pop-jiasu-result .",[1],"tit{color:#fff;font-size:",[0,28],";margin:0;padding:",[0,36]," 0 ",[0,60],";position:relative;z-index:5}\n.",[1],"pop-jiasu-result .",[1],"tit .",[1],"tblue{color:#ffe28d;margin:0 ",[0,8],"}\n.",[1],"pop-jiasu-result .",[1],"btn-blue{border:none}\n.",[1],"pop-jiasu-result .",[1],"txt{color:#fff;font-size:",[0,22],";margin:",[0,12]," 0 0;text-align:center}\n.",[1],"pop-jiasu-result .",[1],"coupon{align-items:center;background-repeat:no-repeat;background-size:cover;box-sizing:border-box;display:flex;flex-direction:row;height:",[0,150],";margin:",[0,40]," auto 0;padding:",[0,16]," ",[0,28]," ",[0,36]," ",[0,26],";position:relative;text-align:left;width:",[0,574],";z-index:5}\n.",[1],"pop-jiasu-result .",[1],"txt + .",[1],"coupon{margin-top:",[0,10],"}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"price{font-size:",[0,24],";font-weight:600;margin:",[0,14]," ",[0,60]," ",[0,14]," ",[0,10],";text-align:center;width:",[0,130],"}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"price .",[1],"strong{font-size:",[0,60],";margin-right:",[0,4],"}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"cont{flex:1}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"strong{font-size:",[0,30],";font-weight:600;line-height:",[0,38],"}\n.",[1],"pop-jiasu-result .",[1],"coupon .",[1],"txt{color:#999;font-size:",[0,22],";margin-top:",[0,4],";text-align:left}\n.",[1],"scroll-wrap .",[1],"pop-jiasu-result .",[1],"gc{color:#fff;font-size:",[0,28],";position:relative;z-index:5}\n.",[1],"pop-end .",[1],"status{padding-top:",[0,40],"}\n.",[1],"pop-end .",[1],"tit{margin:",[0,36]," 0 ",[0,40],"}\n.",[1],"pop-end .",[1],"btn-blue{bottom:",[0,60],"}\n.",[1],"pop-end .",[1],"gc{align-items:center;background-image:url(https://images3.c-ctrip.com/train/2021/app/V8.43/xiaochengxu/huoke/img-bg.png);background-repeat:no-repeat;background-size:cover;bottom:",[0,10],";color:#fff;display:flex;flex-direction:row;font-size:",[0,22],";height:",[0,50],";justify-content:center;left:50%;line-height:",[0,50],";position:absolute;transform:translateX(-50%);white-space:nowrap;width:",[0,430],"}\n.",[1],"banner-box{margin:",[0,30],"}\n.",[1],"banner-box wx-image{width:100%}\n.",[1],"pop-genadv{background-repeat:no-repeat;background-size:",[0,608]," ",[0,632],";height:",[0,632],";margin:0 auto;position:relative;width:",[0,608],"}\n.",[1],"pop-genadv .",[1],"btn-gos{background-color:initial;background-repeat:no-repeat;background-size:",[0,560]," ",[0,148],";bottom:",[0,-64],";height:",[0,148],";left:50%;position:absolute;transform:translateX(-50%);width:",[0,560],"}\n.",[1],"jiasu-gongge{background:#fff;border-radius:4px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;margin:",[0,24]," auto 0;padding:",[0,32]," 0;position:relative;width:",[0,686],";z-index:10}\n.",[1],"jiasu-gongge .",[1],"tit{font-size:",[0,28],";font-weight:600;line-height:",[0,36],";margin:0 ",[0,32]," ",[0,20],";position:relative}\n.",[1],"jiasu-gongge .",[1],"tit::after{border-bottom:1px solid #999;border-left:1px solid #999;content:\x22\x22;height:",[0,12],";margin-top:",[0,-4],";position:absolute;right:0;top:50%;transform:rotate(-135deg);width:",[0,12],"}\n.",[1],"jiasu-gongge-bd{align-items:center;display:flex;flex-direction:row}\n.",[1],"jiasu-gongge-bd .",[1],"item{flex:1;position:relative;text-align:center}\n.",[1],"jiasu-gongge-bd .",[1],"item wx-image{display:block;height:",[0,84],";margin:0 auto;width:",[0,84],"}\n.",[1],"jiasu-gongge-bd .",[1],"item .",[1],"txt{font-size:",[0,26],"}\n.",[1],"scroll-wrap .",[1],"jiasu-gongge-bd .",[1],"item .",[1],"tag{background:#ed4137;border-radius:",[0,30]," ",[0,30]," ",[0,30]," 0;color:#fff;font-size:",[0,20],";left:50%;line-height:",[0,28],";margin-left:",[0,20],";padding:0 ",[0,6],";position:absolute;top:",[0,-4],";width:",[0,80],"}\n.",[1],"jiasu-coupon{background:#fff;border-radius:4px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;margin:",[0,24]," auto 0;padding:",[0,20]," ",[0,32]," ",[0,32],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"jiasu-coupon-hd{align-items:center;display:flex;flex-direction:row}\n.",[1],"jiasu-coupon-hd .",[1],"cont{flex:1;font-size:",[0,28],";font-weight:600}\n.",[1],"jiasu-coupon-hd .",[1],"btn-used{background:-webkit-linear-gradient(left,#ffa50a,#f70);border-radius:",[0,40],";color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,62],";line-height:",[0,62],";padding:0;width:",[0,186],"}\n.",[1],"jiasu-coupon-bd{overflow:hidden;padding-top:",[0,4],"}\n.",[1],"jiasu-coupon-bd .",[1],"item{align-items:center;background:url(https://pic.c-ctrip.com/train/wechat/robshare/coupon-bg.png) no-repeat;background-size:cover;display:flex;flex-direction:row;float:left;height:",[0,116],";margin-top:",[0,16],";position:relative;width:",[0,302],"}\n.",[1],"jiasu-coupon-bd .",[1],"item:nth-child(even){float:right}\n.",[1],"cont{flex:1}\n.",[1],"torage{color:#f70}\n.",[1],"newfeat .",[1],"jiasu-top-box{background-size:100% 100%;min-height:",[0,336],";position:relative}\n.",[1],"newfeat .",[1],"jiasu-top-box .",[1],"top-img{display:block;width:100%}\n.",[1],"newfeat .",[1],"jiasu-slogan{align-items:center;bottom:",[0,320],";display:flex;flex-direction:row;height:",[0,80],";left:",[0,190],";position:absolute}\n.",[1],"newfeat .",[1],"jiasu-slogan .",[1],"tit{background:url(https://pic.c-ctrip.com/train/wechat/robshare/slogan3.png) no-repeat;background-size:",[0,540]," ",[0,200],"}\n.",[1],"newfeat .",[1],"jiasu-tick .",[1],"city::before{border-width:",[0,4]," 0 0 ",[0,4],";content:\x22「\x22;left:",[0,-15],";top:0}\n.",[1],"newfeat .",[1],"jiasu-tick .",[1],"city::after{border-width:0 ",[0,4]," ",[0,4]," 0;bottom:0;content:\x22」\x22;right:",[0,-15],"}\n.",[1],"newfeat .",[1],"jiasu-tag{background:-webkit-linear-gradient(-45deg,#f77668,#ed4137);border-radius:",[0,20]," ",[0,20]," ",[0,20]," 0;color:#fff!important;font-size:",[0,20],";height:",[0,40],";line-height:",[0,40],";padding:0 ",[0,10],";position:absolute;right:",[0,38],";top:",[0,-8],"}\n.",[1],"newfeat .",[1],"white-box{background-color:#fff;border-radius:4px;box-shadow:0 0 16px rgb(27,35,63,.08);box-sizing:border-box;margin:",[0,-90]," ",[0,30]," ",[0,24],";position:relative;z-index:10}\n.",[1],"newfeat .",[1],"finish-box,.",[1],"newfeat .",[1],"jiasu-box{background-image:url(https://pic.c-ctrip.com/train/wechat/robshare/jiasu-hd.png);background-repeat:no-repeat;background-size:100% ",[0,140],"}\n.",[1],"newfeat .",[1],"jiasu-hd{align-items:center;display:flex;flex-direction:row;height:",[0,132],";padding:0 ",[0,30],"}\n.",[1],"newfeat .",[1],"jiasu-hd .",[1],"icon-supman{background:url(//pic.c-ctrip.com/train/wechat/icon-supman-s.png) no-repeat;background-size:cover;height:",[0,120],";margin-right:",[0,24],";width:",[0,120],"}\n.",[1],"newfeat .",[1],"jiasu-hd .",[1],"tit{font-size:",[0,36],";font-weight:600;line-height:",[0,42],"}\n.",[1],"newfeat .",[1],"jiasu-hd .",[1],"txt{color:#999;font-size:",[0,24],";line-height:",[0,30],";margin-top:",[0,4],"}\n.",[1],"newfeat .",[1],"jiasu-bd{background:-webkit-linear-gradient(top,#fff4ed,#fff 80%);border-radius:6px 6px 0 0;margin:",[0,10]," ",[0,16]," 0;padding:",[0,28]," ",[0,16]," ",[0,32],"}\n.",[1],"newfeat .",[1],"jiasu-line{background:#ffe5d7;border-radius:",[0,20],";height:",[0,20],";position:relative}\n.",[1],"newfeat .",[1],"jiasu-line .",[1],"line{background:-webkit-linear-gradient(left,#ffda8e,#ff692b);border-radius:",[0,20],";height:",[0,20],";left:0;position:absolute;top:0}\n.",[1],"newfeat .",[1],"jiasu-line .",[1],"line::after{background:url(https://pic.c-ctrip.com/train/wechat/robshare/jiasu-line-dot.png) no-repeat;background-size:cover;content:\x22\x22;height:",[0,36],";position:absolute;right:",[0,-4],";top:50%;transform:translateY(-50%);width:",[0,64],"}\n.",[1],"newfeat .",[1],"jiasu-label{display:flex;flex-direction:row;flex-flow:row wrap;justify-content:space-between;margin:",[0,20]," 0 ",[0,54],";position:relative}\n.",[1],"newfeat .",[1],"jiasu-label .",[1],"item{color:#999;font-size:",[0,22],";line-height:",[0,34],"}\n.",[1],"advs-box{margin:0 ",[0,30]," ",[0,24],"}\n.",[1],"advs-box wx-image{border-radius:6px;display:block;height:auto;width:100%}\n.",[1],"qp-shuangtongdao{align-items:center;display:flex;flex-direction:row}\n.",[1],"qp-shuangtongdao .",[1],"img-std{background:url(https://pic.c-ctrip.com/train/wechat/robshare/tag-std.png) no-repeat;background-size:cover;height:",[0,36],";width:",[0,322],"}\n.",[1],"qp-shuangtongdao .",[1],"ifont-qus{color:#999;font-size:",[0,26],";margin-left:",[0,8],"}\n.",[1],"qp-shuangtongdao .",[1],"rbox{flex:1;position:relative;text-align:right}\n.",[1],"qp-shuangtongdao .",[1],"item{color:#0086f6;display:inline-block;font-size:",[0,24],";margin-left:",[0,16],";margin-top:-2px;padding-left:",[0,10],";vertical-align:middle}\n.",[1],"qp-shuangtongdao .",[1],"item::before{background:#0086f6;content:\x22\x22;height:",[0,4],";left:",[0,-2],";position:absolute;top:50%;vertical-align:middle;width:",[0,4],"}\n.",[1],"scroll-wrap .",[1],"gain-afass-new .",[1],"tit .",[1],"ifont-qus{color:#f73452;font-size:",[0,32],";margin-left:",[0,8],"}\n.",[1],"scroll-wrap .",[1],"gain-afass-loss .",[1],"tit .",[1],"ifont-qus{color:#f60;font-size:",[0,32],";margin-left:",[0,8],"}\n.",[1],"scroll-wrap .",[1],"ruleCard.",[1],"backmask{position:absolute}\n.",[1],"ruleCard.",[1],"backmask{background-color:transparent;top:0;z-index:-1}\n.",[1],"ruleCard-main.",[1],"pop-botm,.",[1],"ruleCard.",[1],"backmask{bottom:0;left:0;right:0;transition:all .3s ease-in-out}\n.",[1],"ruleCard-main.",[1],"pop-botm{background:#fff;border-radius:16px 16px 0 0;padding-bottom:env(safe-area-inset-bottom);position:absolute;top:auto;transform:translate3d(0,200%,0);z-index:1000}\n.",[1],"ruleCard-main.",[1],"active{transform:translate3d(0,0,0)}\n.",[1],"reduce-coupon{background-color:#fff;border-radius:",[0,12],";box-shadow:0 0 20px 0 rgba(0,0,0,.07);margin:",[0,24]," auto;padding-bottom:",[0,32],";width:",[0,686],"}\n.",[1],"reduce-coupon .",[1],"tit{align-items:center;background:url(https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/wechat_qpzlyhxklc/pic-zhuangshi.png) no-repeat 100% 0;background-size:contain;color:#333;display:flex;flex-direction:row;font-size:",[0,28],";font-weight:600;gap:",[0,16],";height:",[0,80],";padding:0 ",[0,32],"}\n.",[1],"reduce-coupon .",[1],"tit .",[1],"sub{color:#999;font-size:",[0,22],";font-weight:400}\n.",[1],"reduce-coupon .",[1],"cont{align-items:flex-end;display:flex;flex-direction:row;justify-content:space-between;padding:0 ",[0,32],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc{align-items:center;display:flex;flex-direction:row;gap:",[0,16],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc wx-image{height:",[0,64],";width:",[0,64],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text{text-align:left}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text .",[1],"sub{color:#333;font-size:",[0,30],";font-weight:500;line-height:",[0,40],";margin-bottom:",[0,10],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text .",[1],"price{align-items:flex-end;color:#f70;display:flex;flex-direction:row;font-size:",[0,22],";line-height:1}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text .",[1],"price .",[1],"b{font-size:",[0,30],";font-weight:500;margin-right:",[0,4],"}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"desc .",[1],"text .",[1],"price wx-text{color:#666;text-decoration:line-through}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"btn{position:relative}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"tag{background:#ff5d03;border-radius:",[0,20],";color:#fff;font-size:",[0,22],";padding:",[0,4]," ",[0,8],";position:absolute;right:0;top:",[0,-56],";white-space:nowrap}\n.",[1],"reduce-coupon .",[1],"cont .",[1],"tag::before{background:url(https://images3.c-ctrip.com/train/2022/app/8.47/zengzhang/wechat_qpzlyhxklc/shape_orange.png) no-repeat;background-size:contain;bottom:",[0,-6],";content:\x22\x22;height:",[0,6],";left:",[0,40],";position:absolute;width:",[0,12],"}\n.",[1],"reduce-coupon .",[1],"cont wx-button{background:linear-gradient(-90deg,#f70,#ffa50a);border-radius:",[0,8],";color:#fff;font-size:",[0,26],";height:",[0,60],";width:",[0,144],"}\n.",[1],"jiasu-fanbei-box{height:",[0,426],";margin:",[0,210]," auto 0;padding:",[0,1]," 0;position:relative;width:",[0,580],";z-index:2}\n.",[1],"jiasu-fanbei-box .",[1],"tit{font-size:",[0,28],";font-weight:600;line-height:",[0,40],";text-align:center}\n.",[1],"jiasu-fanbei-bd{align-items:center;color:#fff;display:flex;flex-direction:row;flex-flow:row wrap;justify-content:space-between;margin:",[0,-20]," auto 0;text-align:center;width:",[0,510],"}\n.",[1],"jiasu-coupon-box{box-sizing:border-box;height:",[0,426],";margin:",[0,210]," auto 0;padding-top:",[0,110],";position:relative;width:",[0,580],";z-index:2}\n.",[1],"jiasu-coupon-list{-webkit-overflow-scrolling:touch;max-height:",[0,240],";overflow-y:auto}\n.",[1],"jiasu-coupon-list .",[1],"item{background-repeat:no-repeat;background-size:cover;box-sizing:border-box;height:",[0,150],";margin:",[0,-24]," auto 0;padding:",[0,10]," ",[0,20]," ",[0,30],";width:",[0,574],"}\n.",[1],"jiasu-coupon-list .",[1],"item,.",[1],"stu-coupon .",[1],"item{align-items:center;display:flex;flex-direction:row}\n.",[1],"stu-coupon .",[1],"item{background:#fff6ef;border-radius:6px;color:#83451d;height:",[0,104],";margin-top:",[0,16],";padding:0 ",[0,16]," 0 ",[0,8],";position:relative}\n.",[1],"stu-coupon .",[1],"item::after,.",[1],"stu-coupon .",[1],"item::before{background:#fff;border-radius:",[0,24],";content:\x22\x22;height:",[0,24],";position:absolute;right:",[0,170],";width:",[0,24],"}\n.",[1],"xinke-tequan{background:#fff;border-radius:6px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);box-sizing:border-box;margin:",[0,24]," auto ",[0,40],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"xinke-tequan-hd{align-items:center;background:url(https://images3.c-ctrip.com/train/activity/20200714-vip-qiangpiao/robshare-equity-hd.png) no-repeat;background-size:100% ",[0,134],";border-radius:6px 6px 0 0;display:flex;flex-direction:row;height:",[0,134],";padding:0 ",[0,32],"}\n.",[1],"gifts-temp{box-sizing:initial}\n.",[1],"gifts-temp .",[1],"gifts-temp-hd{align-items:center;background:url(https://images3.c-ctrip.com/train/applets/8.17/bg_oem@3x.png) no-repeat;background-size:100% 100%;display:flex;flex-direction:row;height:",[0,134],";justify-content:space-around;width:100%}\n.",[1],"gifts-temp .",[1],"cont-wrap{flex:1}\n.",[1],"gifts-temp .",[1],"gifts-temp-hd .",[1],"tit{font-size:",[0,32],";font-weight:600}\n.",[1],"gifts-temp .",[1],"gifts-temp-hd .",[1],"txt{color:#a3a3b5;font-size:",[0,22],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-hd .",[1],"btn-get{background:#ff5164;border-radius:",[0,33],";box-sizing:initial;color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,62],";line-height:",[0,62],";text-align:center;width:",[0,186],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd{align-items:flex-end;display:flex;flex-direction:row;height:",[0,190],";margin-top:",[0,-8],";overflow-x:auto;width:100%}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"cashback{background:url(https://images3.c-ctrip.com/train/applets/8.17/bg_cash@3x.png) no-repeat;background-size:100% 100%;color:#d83535;font-size:",[0,40],";font-weight:600;height:",[0,112],";line-height:",[0,112],";text-align:center;width:100%}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"pr{font-size:",[0,52],";margin-right:",[0,10],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"pr::before{content:\x22￥\x22;font-size:",[0,32],"}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"tit{color:#955d32;font-size:",[0,40],";font-weight:600;height:",[0,56],";padding:",[0,28]," 0;text-align:center}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"pr{font-size:",[0,48],";margin-right:",[0,10],"}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"newcustomer{padding-top:",[0,20],";width:auto}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"newcustomer-wrap3{width:100%}\n.",[1],"gifts-temp .",[1],"gifts-temp-bd .",[1],"ifont-detail{color:#d3ad90;margin-left:",[0,4],"}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"item-wrap{display:flex;flex-direction:row;gap:",[0,8],";justify-content:left;position:relative}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"item{align-items:center;background:#fff;border-radius:6px 6px 6px 6px;box-shadow:inset 0 0 15px 0 rgba(255,130,146,.25);display:flex;flex-direction:column;flex-shrink:0;height:",[0,158],";margin-left:",[0,12],";width:",[0,180],"}\n.",[1],"gifts-temp .",[1],"newcustomer .",[1],"item:first-child{margin-left:0}\n.",[1],"gifts-temp .",[1],"item wx-image{float:left;height:",[0,90],";position:relative;transform:translateY(-24%);width:",[0,90],"}\n.",[1],"gifts-temp .",[1],"item .",[1],"txt-wrap{align-items:center;display:flex;flex-direction:column;position:relative;transform:translateY(-26%)}\n.",[1],"gifts-temp .",[1],"item .",[1],"txt-wrap .",[1],"name{color:#333;font-family:PingFangSC-Semibold;font-size:",[0,28],";font-weight:600;letter-spacing:0;line-height:",[0,36],"}\n.",[1],"gifts-temp .",[1],"item .",[1],"txt-wrap .",[1],"desc{color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400;letter-spacing:0;line-height:",[0,30],";margin-top:",[0,4],"}\n.",[1],"gifts-temp .",[1],"add{height:",[0,20],";position:relative;width:100%}\n.",[1],"gifts-temp .",[1],"add wx-image{height:",[0,62],";left:50%;position:absolute;top:-75%;transform:translate(-50%);width:",[0,62],"}\n.",[1],"cashback-coupon{align-items:center;background:#fff;border-radius:10px;border-radius:4px;box-shadow:0 0 ",[0,24]," rgba(27,35,63,.08);display:flex;flex-direction:row;height:",[0,128],";margin:",[0,16]," ",[0,32],";padding:0 ",[0,32],"}\n.",[1],"pop-fanxian-xinke{background:url(https://images3.c-ctrip.com/train/app/828/qiangpiao/xiaochengxu/pop2/pop_bg.png) no-repeat;background-size:100% 100%}\n.",[1],"pop-fanxian-xinke,.",[1],"pop-fanxian-xinke.",[1],"new{height:",[0,770],";left:50%;position:fixed;top:50%;transform:translate(-50%,-50%);width:",[0,680],";z-index:3002}\n.",[1],"pop-fanxian-xinke.",[1],"new{background:url(https://images3.c-ctrip.com/train/dulujie/pop_bg.png) no-repeat;background-size:100% 100%}\n.",[1],"pop-fanxian-xinke .",[1],"txt{color:#fff;font-size:",[0,26],";margin-top:",[0,272],";text-align:center}\n.",[1],"pop-fanxian-xinke .",[1],"bd{display:flex;flex-direction:row;justify-content:center;margin-top:",[0,84],"}\n.",[1],"pop-fanxian-xinke .",[1],"bd.",[1],"widen{margin-top:",[0,104],"}\n.",[1],"pop-fanxian-xinke .",[1],"dialog-hd{display:flex;flex-direction:row;left:",[0,22],";position:absolute;top:",[0,-100],"}\n.",[1],"pop-fanxian-xinke .",[1],"dialog-hd .",[1],"avatar{background:url(\x22https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png\x22) no-repeat;background-size:100% 100%;border:2px solid #fff;border-radius:50%;height:",[0,88],";width:",[0,88],"}\n.",[1],"pop-fanxian-xinke .",[1],"dialog-hd .",[1],"txt{background:url(\x22https://images3.c-ctrip.com/train/dulujie/bg_dialog2@3x.png\x22) no-repeat;background-size:100% 100%;color:#fff;font-size:",[0,28],";height:",[0,88],";line-height:",[0,88],";margin-left:",[0,16],";margin-top:0;text-align:center;width:",[0,436],"}\n.",[1],"pop-share-guide{background:url(https://images3.c-ctrip.com/train/dulujie/bg1@3x.png) no-repeat;background-size:100% 100%;height:",[0,830],";left:50%;position:absolute;top:50%;transform:translate(-50%,-50%);width:",[0,750],";z-index:3002}\n.",[1],"pop-share-guide.",[1],"luck{background:url(https://images3.c-ctrip.com/train/dulujie/bg-6.png) no-repeat;background-size:100% 100%;height:",[0,940],"}\n.",[1],"pop-share-guide.",[1],"luckReceived{background:url(https://images3.c-ctrip.com/train/dulujie/bg-7.png) no-repeat;background-size:100% 100%;height:",[0,896],"}\n.",[1],"pop-share-guide .",[1],"hd{color:#fff;font-size:",[0,28],";font-weight:600;padding-top:",[0,264],";text-align:center}\n.",[1],"pop-share-guide .",[1],"bd .",[1],"avatar{background:url(\x22https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png\x22) no-repeat;background-size:100% 100%;border:2px solid #fff;border-radius:50%;box-shadow:0 0 16px rgba(20,152,255,.15);height:",[0,84],";left:",[0,136],";position:absolute;top:",[0,360],";width:",[0,84],"}\n.",[1],"pop-share-guide .",[1],"bd .",[1],"tips{color:#0086f6;font-size:",[0,28],";left:",[0,248],";line-height:",[0,44],";position:absolute;top:",[0,360],";width:",[0,362],"}\n.",[1],"pop-share-guide .",[1],"txt{color:#fff;font-size:",[0,24],";left:50%;opacity:.7;position:absolute;text-align:center;top:",[0,520],";transform:translateX(-50%);width:",[0,600],"}\n.",[1],"pop-share-guide .",[1],"btn{background:url(https://images3.c-ctrip.com/train/dulujie/btn_1@3x%20.png) no-repeat;background-size:100% 100%;height:",[0,196],";position:absolute;top:",[0,520],";width:100%}\n.",[1],"pop-share-guide .",[1],"btn.",[1],"yellow{background:url(https://images3.c-ctrip.com/train/dulujie/bt-1.png) no-repeat;background-size:100% 100%;height:",[0,196],";position:absolute;top:",[0,630],";width:100%}\n.",[1],"pop-share-guide .",[1],"received-text{align-items:center;color:#fff;display:flex;flex-direction:row;font-size:",[0,28],";font-weight:600;left:50%;position:absolute;top:",[0,690],";transform:translateX(-50%)}\n.",[1],"pop-share-guide .",[1],"ifont-arr{font-size:",[0,20],";margin-left:",[0,6],"}\n.",[1],"pop-share-guide .",[1],"ifont-closed{bottom:",[0,-30],";color:#fff;font-size:",[0,64],";left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-share-guide .",[1],"dialog-hd{display:flex;flex-direction:row;position:absolute;top:",[0,-136],"}\n.",[1],"pop-share-guide .",[1],"dialog-hd .",[1],"avatar{background:url(\x22https://images3.c-ctrip.com/train/dulujie/img_photo_default@3x.png\x22) no-repeat;background-size:100% 100%;border:2px solid #fff;border-radius:50%;height:",[0,88],";width:",[0,88],"}\n.",[1],"pop-share-guide .",[1],"dialog-hd .",[1],"txt{background:url(\x22https://images3.c-ctrip.com/train/dulujie/bg_dialog1@3x.png\x22) no-repeat;background-size:100% 100%;color:#9a9ad0;font-size:",[0,28],";height:",[0,88],";line-height:",[0,88],";text-align:center;width:",[0,390],"}\n.",[1],"activity-box .",[1],"title-bar{align-items:center;display:flex;flex-direction:row;justify-content:space-between}\n.",[1],"activity-box .",[1],"detail-btn{color:#666;font-size:",[0,24],";padding-right:",[0,32],"}\n.",[1],"activity-box .",[1],"detail-btn .",[1],"ifont-arr{color:#ccc;font-size:",[0,20],";margin:-2px 0 0 ",[0,8],";transform:rotate(0)}\n.",[1],"wx-reshare .",[1],"ticket-box-container{display:flex;flex-direction:row;justify-content:space-between;padding:",[0,24]," ",[0,32]," ",[0,20],"}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-stamp{background:url(https://images3.c-ctrip.com/train/2022/app/8.52/zengzhang/ercifenx/yilingqu@3x.png)no-repeat;background-size:contain;height:",[0,72],";position:absolute;right:0;top:0;width:",[0,84],"}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-box{background:url(https://images3.c-ctrip.com/train/2022/app/8.53/zengzhang/zengzhang/quan_bg@3x.png)no-repeat;background-size:contain;color:#ff5a75;display:flex;flex-direction:row;height:60px;justify-content:space-between;position:relative;width:100px}\n.",[1],"wx-reshare .",[1],"ticket-box-container .",[1],"ticket-btn{align-items:center;background-color:initial;color:#ff5a75;display:flex;flex-direction:row;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;justify-content:center;width:30%;writing-mode:vertical-rl}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-dot-back{align-items:center;display:flex;flex-direction:row;height:",[0,30],";justify-content:center;margin-bottom:",[0,8],";width:",[0,30],"}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-dot-back.",[1],"orange{background-color:rgba(255,119,0,.2);border-radius:50%}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-dot-back.",[1],"orange .",[1],"progress-target-dot{background-color:#f70}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target{display:flex;flex-direction:row;justify-content:space-around;position:relative}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-box{align-items:center;display:flex;flex-direction:column}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-target-desc{color:#333;font-family:PingFangSC-Regular;font-size:",[0,24],";font-weight:400}\n.",[1],"wx-reshare .",[1],"invite-progress .",[1],"progress-stick-container{display:flex;flex-direction:row;position:absolute;top:",[0,14],";width:65%}\n.",[1],"calendar-new .",[1],"hd{align-items:center;box-sizing:border-box;display:flex;flex-direction:row;height:",[0,54],";justify-content:space-between;padding:0 ",[0,24],"}\n.",[1],"calendar-new .",[1],"hd .",[1],"tit{color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,26],";font-weight:600;line-height:",[0,56],";padding-left:",[0,8],"}\n.",[1],"calendar-new .",[1],"hd .",[1],"sub{align-items:center;color:#ff6500;color:#fff;display:flex;flex-direction:row;font-family:PingFangSC-Semibold;font-size:",[0,24],";font-weight:500;line-height:",[0,54],"}\n.",[1],"calendar-new .",[1],"hd .",[1],"sub .",[1],"ifont-arr{color:#fff;font-size:",[0,18],";margin-left:",[0,10],"}\n.",[1],"calendar-new .",[1],"bd{box-sizing:border-box;display:flex;flex-direction:row;gap:",[0,0],";justify-content:space-around;padding:0 ",[0,8],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont{align-items:center;display:flex;flex:none;flex-direction:column;padding-top:",[0,14],";position:relative;width:",[0,335],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box{align-items:center;display:flex;flex-direction:row;height:2.1rem;justify-content:center;margin-top:",[0,16],";pointer-events:none;text-align:center}\n.",[1],"calendar-new .",[1],"bd .",[1],"img,.",[1],"calendar-new .",[1],"bd .",[1],"img2{height:",[0,32],";pointer-events:none;transform:translateY(.02rem);width:unset}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"cont{align-items:center;display:flex;flex:none;flex-direction:column;gap:",[0,20],";height:100%;margin-top:",[0,28],";width:",[0,335],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"cont .",[1],"lunar{color:rgba(255,89,77,.62);font-size:",[0,24],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"date{align-items:center;color:rgba(0,137,102,.62);display:flex;flex-direction:row;font-size:",[0,26],";font-weight:500;gap:",[0,8],";margin-bottom:",[0,6],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"date .",[1],"m{align-items:center;background:#009e6a;border-radius:",[0,7.2],";color:#fff;display:flex;flex-direction:row;font-size:",[0,26],";font-weight:400;font-weight:600;height:",[0,38],";justify-content:center;text-align:center;width:",[0,48],"}\n.",[1],"calendar-new .",[1],"bd .",[1],"cont-box .",[1],"txt{align-items:center;color:rgba(0,137,102,.8);display:flex;flex-direction:row;font-size:",[0,26],";font-weight:500;gap:",[0,8],";margin-bottom:",[0,6],"}\n.",[1],"pop-share-qrcode{top:40%;z-index:3002}\n.",[1],"pop-lottery,.",[1],"pop-share-qrcode{left:50%;position:absolute;transform:translate(-50%,-50%)}\n.",[1],"pop-lottery{box-sizing:border-box;height:362px;top:45%;width:300px;z-index:1000}\n.",[1],"pop-mid-hd .",[1],"txt{color:#111;font-family:PingFangSC-Semibold;font-size:14px;font-weight:600;justify-content:center;letter-spacing:.16px;line-height:20px;margin-top:6px;position:relative;z-index:3}\n.",[1],"pop-mid-botm .",[1],"btn-submit .",[1],"tit,.",[1],"pop-mid-hd .",[1],"txt{align-items:center;display:flex;flex-direction:row}\n.",[1],"pop-mid-botm .",[1],"btn-submit .",[1],"tit{height:100%}\n.",[1],"pop-mid-botm .",[1],"btn-submit wx-image{height:20px}\n.",[1],"pop-mid-botm .",[1],"info{margin-top:14px;text-align:center}\n.",[1],"pop-mid-botm .",[1],"info .",[1],"ifont-arr{font-size:11px;margin-left:6px}\n.",[1],"pop-mid-botm .",[1],"lottie-hand{height:72px;margin-top:-36px;pointer-events:none;position:absolute;right:0;width:72px}\n.",[1],"pop-lottery-city{display:flex;flex-direction:row;margin:20px 16px 0;white-space:nowrap}\n.",[1],"pop-lottery-city-swiper-item-wrap{display:flex}\n.",[1],"pop-lottery-city wx-li{display:1;height:130px;margin-right:8px;position:relative;width:84px}\n.",[1],"pop-lottery-city wx-li:last-child{margin-right:0}\n.",[1],"toolbar-list::-webkit-scrollbar{display:none}\n.",[1],"toolbar-after-assist .",[1],"toolbar-item-list{display:-webkit-flex;display:flex;flex-direction:row;height:",[0,110],"}\n.",[1],"gain-afass-flex{padding-right:",[0,8],";width:100%}\n.",[1],"gain-afass-item-list{display:-webkit-flex;margin-top:",[0,20],"}\n.",[1],"gain-afass .",[1],"tit,.",[1],"gain-afass-item-list{display:flex;flex-direction:row;padding-left:",[0,16],"}\n.",[1],"gain-afass .",[1],"tit{align-items:flex-end;padding-top:",[0,18],";text-indent:",[0,8],"}\n.",[1],"skyline-calendar-container{align-self:center;background:#fff;border-radius:",[0,24],";height:",[0,174],";margin-top:",[0,12],";position:relative}\n.",[1],"skyline-calendar-icon{height:",[0,98],";left:",[0,0],";position:absolute;top:",[0,0],";width:",[0,144],"}\n.",[1],"skyline-calendar-line{height:",[0,2],";left:",[0,32],";position:absolute;top:",[0,108],";width:",[0,427],"}\n.",[1],"skyline-calendar-bg{height:",[0,174],";position:absolute;right:",[0,0],";top:",[0,0],";width:",[0,348],"}\n.",[1],"skyline-calendar-title-box{align-items:center;display:flex;flex-direction:row;left:",[0,140],";position:absolute;top:",[0,24],"}\n.",[1],"skyline-calendar-title-box .",[1],"skyline-sell-tag{margin-left:",[0,2],"}\n.",[1],"skyline-calendar-title1,.",[1],"skyline-calendar-title2,.",[1],"skyline-skyline-calendar-container .",[1],"skyline-calendar-title1{height:",[0,32],";width:",[0,60],"}\n.",[1],"skyline-calendar-title3{height:",[0,32],";width:",[0,120],"}\n.",[1],"skyline-sell-title3{height:",[0,32],";margin-left:",[0,4],";width:",[0,138],"}\n.",[1],"skyline-sell-title3-yks{width:",[0,102],"}\n.",[1],"skyline-sell-tag{height:",[0,34],";width:",[0,84],"}\n.",[1],"skyline-sell-txt-tag{left:",[0,435],";position:absolute;top:",[0,24],"}\n.",[1],"skyline-sell-btn-tag{position:absolute;right:0;top:",[0,-24],"}\n.",[1],"skyline-calendar-day{font-size:",[0,34],";font-weight:800;letter-spacing:",[0,-.2],";line-height:",[0,34],";margin-left:",[0,4],";margin-right:",[0,4],";margin-top:",[0,-2],";text-align:center;white-space:nowrap}\n.",[1],"skyline-calendar-text1{left:",[0,32],"}\n.",[1],"skyline-calendar-text1,.",[1],"skyline-calendar-text2{font-family:PingFang SC,sans-serif;font-size:",[0,24],";font-weight:400;line-height:",[0,30],";position:absolute;text-align:right;top:",[0,124],";white-space:nowrap}\n.",[1],"skyline-calendar-text2{left:",[0,268],"}\n.",[1],"skyline-calendar-month{font-family:PingFang SC,sans-serif;font-size:",[0,24],";font-weight:400;left:",[0,198],";line-height:",[0,30],";position:absolute;text-align:right;top:",[0,124],";white-space:nowrap}\n.",[1],"skyline-calendar-month-box{left:",[0,156],"}\n.",[1],"skyline-calendar-day-box,.",[1],"skyline-calendar-month-box{border-radius:",[0,6],";box-sizing:border-box;height:",[0,30],";padding:",[0,4],";position:absolute;top:",[0,124],";width:",[0,38],"}\n.",[1],"skyline-calendar-day-box{left:",[0,226],"}\n.",[1],"skyline-sell-month-box{left:",[0,252],"}\n.",[1],"skyline-sell-day-box,.",[1],"skyline-sell-month-box{align-items:center;border-radius:",[0,6],";display:flex;height:",[0,30],";justify-content:center;padding:",[0,4],";position:absolute;top:",[0,20],";width:",[0,42],"}\n.",[1],"skyline-sell-day-box{left:",[0,334],"}\n.",[1],"skyline-calendar-day-text,.",[1],"skyline-calendar-month-text{display:block;font-family:TRIPNUMBER-BOLD,sans-serif;font-size:",[0,22],";font-weight:800;line-height:",[0,22],";text-align:center;white-space:nowrap}\n.",[1],"skyline-calendar-lunbo{font-family:PingFang SC,sans-serif;font-size:",[0,24],";font-weight:400;left:",[0,140],";line-height:",[0,30],";position:absolute;text-align:left;top:",[0,62],";white-space:nowrap}\n.",[1],"skyline-calendar-btn{align-items:center;border-radius:",[0,12],";display:flex;height:",[0,60],";justify-content:center;padding:",[0,12]," ",[0,16],";position:absolute;right:",[0,22],";top:",[0,26],";width:",[0,136],"}\n.",[1],"skyline-calendar-btn-text{color:#fff;font-family:PingFang SC,sans-serif;font-size:",[0,26],";font-weight:500;white-space:nowrap}\n.",[1],"pop-xinke-bag{position:absolute}\n.",[1],"pop-xinke-bag .",[1],"price wx-span{font-size:",[0,60],"}\n.",[1],"scroll-wrap .",[1],"jiaus-friend-bd{display:flex}\n.",[1],"scroll-wrap .",[1],"jiaus-friend-bd .",[1],"item{flex:0 0 ",[0,72],";float:none}\n.",[1],"pop-add-qiwei-box,.",[1],"pop-like-video-box{height:100%;position:absolute;width:100%;z-index:1000}\n.",[1],"pop-add-qiwei-content,.",[1],"pop-like-video-content{left:50%;position:absolute;top:50%;transform:translate(-50%,-50%)}\n.",[1],"pop-add-qiwei{background:url(https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/bg_zlhwcg.png) no-repeat;background-size:100% auto;height:",[0,808],";position:relative;width:",[0,600],"}\n.",[1],"after-success-add-qiwei{background:url(https://images3.c-ctrip.com/train/2024/zengzhang/3yue/majiaxiaochengxu/bg_zlcg1.png) no-repeat;background-size:100% auto;height:",[0,854],";position:relative;width:",[0,600],"}\n.",[1],"left-top-title{width:100%}\n.",[1],"add-qiwei-status{color:#111;font-family:PingFangSC-Semibold;font-size:",[0,34],";font-weight:600;letter-spacing:",[0,-.6],";line-height:",[0,44],";margin-left:",[0,40],";padding-top:",[0,40],"}\n.",[1],"add-qiwei-blue-title{height:",[0,46],";margin-left:",[0,40],";margin-top:",[0,16],";width:",[0,308],"}\n.",[1],"after-success-blue-title{height:",[0,110],";width:",[0,374],"}\n.",[1],"add-qiwei-qr-code-box{background-color:#fff;border-radius:",[0,18],";bottom:",[0,202],";box-sizing:border-box;height:",[0,380],";left:50%;padding:",[0,16],";position:absolute;transform:translateX(-50%);width:",[0,380],";z-index:1}\n.",[1],"after-success-qr-code-box{bottom:",[0,194],"}\n.",[1],"add-qiwei-qr-code{height:100%;width:100%}\n.",[1],"icon-click-finger{background:url(https://images3.c-ctrip.com/train/2024/app-jiaocha/24-3/renwuzhongxindiedai/pic_hand1.png) no-repeat;background-size:100% auto;bottom:",[0,156],";height:",[0,174],";position:absolute;right:",[0,8],";width:",[0,144],";z-index:2}\n.",[1],"after-success-finger{bottom:",[0,146],";right:",[0,8],"}\n.",[1],"add-qiwei-bottom-desc{bottom:",[0,98],";color:#111;font-family:PingFangSC-Medium;font-size:",[0,38],";font-weight:500;height:",[0,48],";left:0;letter-spacing:",[0,.6],";line-height:",[0,48],";position:absolute;text-align:center;width:100%}\n.",[1],"after-success-bottom-desc{bottom:",[0,48],"}\n.",[1],"add-qiwei-bottom-tip{align-items:center;bottom:",[0,48],";color:#999;display:flex;font-family:PingFangSC-Regular;font-size:",[0,26],";font-weight:400;height:",[0,30],";justify-content:center;left:0;letter-spacing:0;position:absolute;width:100%}\n.",[1],"icon-right-arrow{height:",[0,22],";width:",[0,22],"}\n.",[1],"add-qiwei-icon-close{height:",[0,64],";margin:",[0,48]," auto 0;width:",[0,64],"}\n.",[1],"pop-like-video{background:url(https://images3.c-ctrip.com/train/2024/zengzhang/12yue/zhulishipinhao/bg.png) no-repeat;background-size:100% auto;height:",[0,750],";position:relative;width:",[0,592],"}\n.",[1],"pop-like-video-img{background:url(https://images3.c-ctrip.com/train/2024/zengzhang/12yue/zhulishipinhao/intro.png) no-repeat;background-size:100% auto;bottom:",[0,230],";height:",[0,326],";width:",[0,584],"}\n.",[1],"pop-like-video-desc,.",[1],"pop-like-video-img{left:50%;position:absolute;transform:translateX(-50%)}\n.",[1],"pop-like-video-desc{bottom:",[0,184],";color:#111;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;line-height:",[0,36],";text-align:center;white-space:pre-wrap;width:100%}\n.",[1],"pop-like-video-btn{background:linear-gradient(-193.94deg,#ffca57 17.27%,#fa5c31 86.01%);border-radius:",[0,24],";bottom:",[0,48],";color:#fff;font-family:PingFangSC-Semibold;font-size:",[0,32],";font-weight:600;height:",[0,94],";left:50%;letter-spacing:-.44px;line-height:",[0,94],";position:absolute;text-align:center;transform:translateX(-50%);width:",[0,520],"}\n.",[1],"highlight-desc{color:#fb6c36}\n.",[1],"icon-like{font-size:",[0,36],";padding-top:",[0,2],"}\n.",[1],"ifont-close{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/7yue/xinke/Cancel.png) no-repeat;background-size:100% 100%;height:",[0,64],";margin:",[0,50]," auto 0;width:",[0,64],"}\n.",[1],"shipinhao-banner-container{background:#fff;border-radius:",[0,24],";border-radius:",[0,12],";box-sizing:border-box;height:100%;padding:",[0,4],";position:relative;width:",[0,686],";z-index:10}\n.",[1],"shipinhao-banner-content{align-items:center;box-sizing:border-box;display:flex;height:100%;justify-content:space-between;padding:",[0,20]," ",[0,28],";position:relative;width:100%}\n.",[1],"shipinhao-banner-bg{height:100%;left:0;position:absolute;top:0;width:100%;z-index:-1}\n.",[1],"shipinhao-banner-title{align-items:center;display:flex}\n.",[1],"shipinhao-banner-title-1{height:",[0,28],";width:",[0,120],"}\n.",[1],"shipinhao-banner-title-2{height:",[0,28],";width:",[0,150],"}\n.",[1],"shipinhao-award-count{color:#f73452;font-family:TRIPNUMBER-BOLD,sans-serif;font-size:",[0,40],";font-weight:700;height:",[0,48],";letter-spacing:",[0,-1.8],";line-height:",[0,48],"}\n.",[1],"shipinhao-banner-bottom-desc{color:#800101;font-family:PingFangSC-Regular;font-size:12px;font-weight:400;letter-spacing:0;margin-top:",[0,8],"}\n.",[1],"pop-like-video-desc-line1{display:flex}\n.",[1],"shipinhao-banner-btn{background:linear-gradient(90deg,#f66,#ff754d);border-radius:",[0,12],";color:#fff;font-family:PingFangSC-Medium;font-size:",[0,26],";font-weight:500;height:",[0,60],";line-height:",[0,60],";text-align:center;width:",[0,136],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/robshare/skyline.wxss:1:121)",{path:"./pages/train/robshare/skyline.wxss"});
}$gwx45_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_3 || [];
function gz$gwx45_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_3=true;
var x=['./pages/train/double/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_3_1()
var xEM=e_[x[0]].i
_ai(xEM,x[1],e_,x[0],1,1)
var oFM=_v()
_(r,oFM)
var fGM=_oz(z,0,e,s,gg)
var cHM=_gd(x[0],fGM,e_,d_)
if(cHM){
var hIM={}
var cur_globalf=gg.f
oFM.wxXCkey=3
cHM(hIM,hIM,oFM,gg)
gg.f=cur_globalf
}
else _w(fGM,x[0],2,14)
xEM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/double/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_3, './pages/train/double/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/double/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_3( './pages/train/double/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/double/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/double/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/double/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_4 || [];
function gz$gwx45_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'cwxAuthFloat'])
Z([[2,'||'],[[7],[3,'configLoading']],[[7],[3,'wechatCheckFlag']]])
Z([3,'check-box'])
Z([[7],[3,'wechatCheckFlag']])
Z([3,'txt'])
Z([3,'\n                页面维护中...\n            '])
Z([3,'onClickKefu'])
Z([3,'kefu'])
Z([3,'联系客服'])
Z([3,'\n            客服热线：95010\n        '])
Z([3,'error'])
Z([3,'onCameraInit'])
Z([3,'front'])
Z([3,'off'])
Z([3,'small'])
Z([a,[3,'height:'],[[7],[3,'cameraHeight']],[3,'px; width: '],[[7],[3,'cameraWidth']],[3,'px']])
Z([3,'wrap'])
Z([3,'image-txt-avatar'])
Z([3,'https://images3.c-ctrip.com/train/dulujie/mengceng@3x.png'])
Z([3,'image-txt'])
Z([3,'tit'])
Z([3,'拍摄时请确保：'])
Z(z[4])
Z([3,'1、光线充足。若光线过暗，请调整环境光线'])
Z(z[4])
Z([3,'2、面部无反光且清晰，无倾斜，切勿遮挡面部'])
Z([3,'image-avatar'])
Z([3,'img'])
Z([3,'https://images3.c-ctrip.com/train/dulujie/paizhaoguifan%20@3x.png'])
Z([[2,'!'],[[7],[3,'rejectAuth']]])
Z([3,'takePhoto'])
Z([3,'btn'])
Z([3,'btn_hover'])
Z(z[27])
Z([3,'https://images3.c-ctrip.com/train/dulujie/btn_take%20photo@3x.png'])
Z([[7],[3,'rejectAuth']])
Z([3,'reject-btn'])
Z([3,'btn-hover'])
Z([3,'openSetting'])
Z([3,'\n                立即授权\n            '])
Z([[7],[3,'securityTipVisible']])
Z([3,'security-tip'])
Z([3,'security-img'])
Z([3,'https://images3.c-ctrip.com/train/dulujie/security.png'])
Z([3,'notice'])
Z([3,'为保证您的账号安全，请拍摄您'])
Z(z[44])
Z([3,'本人的面部照片以完成核验'])
Z([3,'countdown'])
Z([3,'int'])
Z([a,[[7],[3,'countdown']]])
Z([3,'秒后开始验证'])
Z([[7],[3,'popMask']])
Z([a,[3,'pop-mask '],[[2,'?:'],[[7],[3,'popMaskTransition']],[1,'active'],[1,'']]])
Z([[7],[3,'submitLoadingVisible']])
Z([3,'pop-submit'])
Z([3,'box'])
Z([3,'head-img'])
Z([3,'https://images3.c-ctrip.com/train/dulujie/saolianjiance1.png'])
Z([3,'line-img'])
Z([3,'https://images3.c-ctrip.com/train/dulujie/line.png'])
Z([3,'item'])
Z([[7],[3,'submitLoadingStatus']])
Z([3,'name'])
Z([3,'row'])
Z([a,[[6],[[7],[3,'item']],[3,'name']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,1]])
Z([3,'loading'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'status']],[1,2]])
Z([3,'done'])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_4=true;
var x=['./pages/train/face/face.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_4_1()
var cKM=_n('perinfo-protect-float')
_(r,cKM)
var oLM=_n('authorizationFloat')
_rz(z,oLM,'id',0,e,s,gg)
_(r,oLM)
var lMM=_n('view')
var aNM=_v()
_(lMM,aNM)
if(_oz(z,1,e,s,gg)){aNM.wxVkey=1
var bQM=_n('view')
_rz(z,bQM,'class',2,e,s,gg)
var oRM=_v()
_(bQM,oRM)
if(_oz(z,3,e,s,gg)){oRM.wxVkey=1
var xSM=_n('text')
_rz(z,xSM,'class',4,e,s,gg)
var oTM=_oz(z,5,e,s,gg)
_(xSM,oTM)
_(oRM,xSM)
var fUM=_mz(z,'view',['bindtap',6,'class',1],[],e,s,gg)
var cVM=_oz(z,8,e,s,gg)
_(fUM,cVM)
_(oRM,fUM)
var hWM=_oz(z,9,e,s,gg)
_(oRM,hWM)
}
oRM.wxXCkey=1
_(aNM,bQM)
}
else{aNM.wxVkey=2
var l1M=_mz(z,'camera',['binderror',10,'bindinitdone',1,'devicePosition',2,'flash',3,'frameSize',4,'style',5],[],e,s,gg)
var a2M=_n('cover-view')
_rz(z,a2M,'class',16,e,s,gg)
var t3M=_mz(z,'cover-image',['class',17,'src',1],[],e,s,gg)
_(a2M,t3M)
_(l1M,a2M)
var e4M=_n('cover-view')
_rz(z,e4M,'class',19,e,s,gg)
var b5M=_n('cover-view')
_rz(z,b5M,'class',20,e,s,gg)
var o6M=_oz(z,21,e,s,gg)
_(b5M,o6M)
_(e4M,b5M)
var x7M=_n('cover-view')
_rz(z,x7M,'class',22,e,s,gg)
var o8M=_oz(z,23,e,s,gg)
_(x7M,o8M)
_(e4M,x7M)
var f9M=_n('cover-view')
_rz(z,f9M,'class',24,e,s,gg)
var c0M=_oz(z,25,e,s,gg)
_(f9M,c0M)
_(e4M,f9M)
_(l1M,e4M)
_(aNM,l1M)
var hAN=_n('view')
_rz(z,hAN,'class',26,e,s,gg)
var oBN=_mz(z,'image',['class',27,'src',1],[],e,s,gg)
_(hAN,oBN)
_(aNM,hAN)
var oXM=_v()
_(aNM,oXM)
if(_oz(z,29,e,s,gg)){oXM.wxVkey=1
var cCN=_mz(z,'view',['bindtap',30,'class',1,'hoverClass',2],[],e,s,gg)
var oDN=_mz(z,'image',['class',33,'src',1],[],e,s,gg)
_(cCN,oDN)
_(oXM,cCN)
}
var cYM=_v()
_(aNM,cYM)
if(_oz(z,35,e,s,gg)){cYM.wxVkey=1
var lEN=_mz(z,'view',['class',36,'hoverClass',1],[],e,s,gg)
var aFN=_n('button')
_rz(z,aFN,'openType',38,e,s,gg)
var tGN=_oz(z,39,e,s,gg)
_(aFN,tGN)
_(lEN,aFN)
_(cYM,lEN)
}
var oZM=_v()
_(aNM,oZM)
if(_oz(z,40,e,s,gg)){oZM.wxVkey=1
var eHN=_n('view')
_rz(z,eHN,'class',41,e,s,gg)
var bIN=_mz(z,'image',['class',42,'src',1],[],e,s,gg)
_(eHN,bIN)
var oJN=_n('view')
_rz(z,oJN,'class',44,e,s,gg)
var xKN=_oz(z,45,e,s,gg)
_(oJN,xKN)
_(eHN,oJN)
var oLN=_n('view')
_rz(z,oLN,'class',46,e,s,gg)
var fMN=_oz(z,47,e,s,gg)
_(oLN,fMN)
_(eHN,oLN)
var cNN=_n('view')
_rz(z,cNN,'class',48,e,s,gg)
var hON=_n('view')
_rz(z,hON,'class',49,e,s,gg)
var oPN=_oz(z,50,e,s,gg)
_(hON,oPN)
_(cNN,hON)
var cQN=_n('view')
var oRN=_oz(z,51,e,s,gg)
_(cQN,oRN)
_(cNN,cQN)
_(eHN,cNN)
_(oZM,eHN)
}
oXM.wxXCkey=1
cYM.wxXCkey=1
oZM.wxXCkey=1
}
var tOM=_v()
_(lMM,tOM)
if(_oz(z,52,e,s,gg)){tOM.wxVkey=1
var lSN=_n('view')
_rz(z,lSN,'class',53,e,s,gg)
_(tOM,lSN)
}
var ePM=_v()
_(lMM,ePM)
if(_oz(z,54,e,s,gg)){ePM.wxVkey=1
var aTN=_n('view')
_rz(z,aTN,'class',55,e,s,gg)
var tUN=_n('view')
_rz(z,tUN,'class',56,e,s,gg)
var eVN=_mz(z,'image',['class',57,'src',1],[],e,s,gg)
_(tUN,eVN)
var bWN=_mz(z,'image',['class',59,'src',1],[],e,s,gg)
_(tUN,bWN)
_(aTN,tUN)
var oXN=_v()
_(aTN,oXN)
var xYN=function(f1N,oZN,c2N,gg){
var o4N=_n('view')
_rz(z,o4N,'class',64,f1N,oZN,gg)
var l7N=_n('view')
var a8N=_oz(z,65,f1N,oZN,gg)
_(l7N,a8N)
_(o4N,l7N)
var c5N=_v()
_(o4N,c5N)
if(_oz(z,66,f1N,oZN,gg)){c5N.wxVkey=1
var t9N=_n('view')
_rz(z,t9N,'class',67,f1N,oZN,gg)
_(c5N,t9N)
}
var o6N=_v()
_(o4N,o6N)
if(_oz(z,68,f1N,oZN,gg)){o6N.wxVkey=1
var e0N=_n('view')
_rz(z,e0N,'class',69,f1N,oZN,gg)
_(o6N,e0N)
}
c5N.wxXCkey=1
o6N.wxXCkey=1
_(c2N,o4N)
return c2N
}
oXN.wxXCkey=2
_2z(z,62,xYN,e,s,gg,oXN,'item','index','name')
_(ePM,aTN)
}
aNM.wxXCkey=1
tOM.wxXCkey=1
ePM.wxXCkey=1
_(r,lMM)
var bAO=_mz(z,'view',['bindanimationend',70,'class',1],[],e,s,gg)
_(r,bAO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/face/face.wxml'] = [$gwx45_XC_4, './pages/train/face/face.wxml'];else __wxAppCode__['pages/train/face/face.wxml'] = $gwx45_XC_4( './pages/train/face/face.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/face/face.wxss'] = setCssToHead([".",[1],"check-box{position:absolute;text-align:center;top:40%;width:100%}\n.",[1],"check-box .",[1],"kefu,.",[1],"check-box .",[1],"txt{font-size:",[0,34],";font-weight:600}\n.",[1],"check-box .",[1],"kefu{background:-webkit-linear-gradient(left,#00a7fa,#0086f6);border-radius:6px;color:#fff;height:",[0,88],";line-height:",[0,88],";margin:",[0,60]," ",[0,40]," ",[0,10],"}\n.",[1],"image-txt{color:#fff;height:",[0,360],";text-align:center;width:100%;z-index:3002}\n.",[1],"image-txt,.",[1],"wrap{position:fixed}\n.",[1],"image-txt-avatar{height:",[0,360],";width:100%;z-index:3003}\n.",[1],"image-txt .",[1],"tit{font-size:",[0,34],";font-weight:600;margin-top:",[0,32],"}\n.",[1],"image-txt .",[1],"txt{font-size:",[0,26],";margin:",[0,16]," 0}\n.",[1],"image-avatar{height:",[0,800],";pointer-events:none;position:fixed;top:",[0,232],";width:",[0,750],";z-index:960}\n.",[1],"image-avatar .",[1],"img{height:100%;width:100%}\n.",[1],"reject-btn{margin-left:",[0,-127],";width:",[0,254],";z-index:960}\n.",[1],"btn,.",[1],"reject-btn{bottom:10%;height:",[0,144],";left:50%;position:fixed}\n.",[1],"btn{animation:huxi .75s ease-in-out 3;animation-delay:3s;margin-left:",[0,-72],";transform-origin:0 0;width:",[0,144],"}\n.",[1],"btn .",[1],"img{height:100%;width:100%}\n@keyframes huxi{0%,100%{transform:scale(1)}\n50%{transform:scale(1.2)}\n}.",[1],"security-tip{align-items:center;background:rgba(0,0,0,.7);border-radius:",[0,16],";bottom:0;display:flex;flex-flow:column;height:",[0,500],";left:0;margin:auto;position:fixed;right:0;top:0;width:",[0,500],";z-index:960}\n.",[1],"security-tip .",[1],"security-img{height:",[0,186],";margin:32px 0 ",[0,46],";width:",[0,186],"}\n.",[1],"security-tip .",[1],"notice{color:#fff;font-size:",[0,30],";text-align:center;width:",[0,420],"}\n.",[1],"security-tip .",[1],"countdown{align-items:center;color:hsla(0,0%,100%,.7);display:flex;font-size:",[0,26],";margin-top:",[0,26],";text-align:center}\n.",[1],"security-tip .",[1],"countdown .",[1],"int{color:#fff;margin-right:",[0,4],";width:",[0,20],"}\n.",[1],"security-tip .",[1],"tip{align-items:center;color:hsla(0,0%,100%,.9);display:flex;font-size:",[0,22],";margin-top:",[0,52],";text-align:center}\n.",[1],"security-tip .",[1],"tip .",[1],"img{height:",[0,26],";margin-right:",[0,10],";width:",[0,26],"}\n.",[1],"pop-mask{background:rgba(0,0,0,.7);bottom:0;left:0;opacity:0;position:fixed;right:0;top:0;transition:opacity .25s ease-in-out;z-index:960}\n.",[1],"pop-mask.",[1],"active{opacity:1}\n.",[1],"pop-submit{align-items:center;background:#fff;border-radius:",[0,16],";bottom:0;display:flex;flex-flow:column;height:",[0,500],";left:0;margin:auto;position:fixed;right:0;top:0;width:",[0,500],";z-index:960}\n.",[1],"pop-submit .",[1],"box{margin:",[0,56]," 0 ",[0,72],";position:relative}\n.",[1],"pop-submit .",[1],"box .",[1],"head-img{height:",[0,186],";width:",[0,186],"}\n.",[1],"pop-submit .",[1],"box .",[1],"line-img{animation:updown 3s linear infinite;height:",[0,6],";left:0;position:absolute;top:0;width:",[0,186],"}\n.",[1],"pop-submit .",[1],"row{align-items:center;box-sizing:border-box;color:#333;display:flex;font-size:",[0,30],";margin-bottom:",[0,30],";padding:0 ",[0,32],";width:100%}\n.",[1],"pop-submit .",[1],"row .",[1],"loading{animation:rotate 1.5s linear infinite;background:url(https://images3.c-ctrip.com/train/dulujie/Kirby-Yicon-13768.png);background-repeat:no-repeat;background-size:100%;height:",[0,36],";margin-left:auto;width:",[0,36],"}\n.",[1],"pop-submit .",[1],"row .",[1],"done{background:url(https://images3.c-ctrip.com/train/dulujie/Yicon-right.png);background-repeat:no-repeat;background-size:100%;height:",[0,36],";margin-left:auto;width:",[0,36],"}\n@keyframes rotate{from{transform:rotate(0deg)}\nto{transform:rotate(359deg)}\n}@keyframes updown{0%{top:0}\n50%{top:",[0,180],"}\n100%{top:0}\n}",],undefined,{path:"./pages/train/face/face.wxss"});
}$gwx45_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_5 || [];
function gz$gwx45_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_5=true;
var x=['./pages/train/index/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_5_1()
var xCO=_n('text')
_(r,xCO)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/index/index.wxml'] = [$gwx45_XC_5, './pages/train/index/index.wxml'];else __wxAppCode__['pages/train/index/index.wxml'] = $gwx45_XC_5( './pages/train/index/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/index/index.wxss'] = setCssToHead([],undefined,{path:"./pages/train/index/index.wxss"});
}$gwx45_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_6 || [];
function gz$gwx45_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_6=true;
var x=['./pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_6_1()
var fEO=e_[x[0]].i
_ai(fEO,x[1],e_,x[0],1,1)
var cFO=_v()
_(r,cFO)
var hGO=_oz(z,0,e,s,gg)
var oHO=_gd(x[0],hGO,e_,d_)
if(oHO){
var cIO={}
var cur_globalf=gg.f
cFO.wxXCkey=3
oHO(cIO,cIO,cFO,gg)
gg.f=cur_globalf
}
else _w(hGO,x[0],2,14)
fEO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_6, './pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_6( './pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/invitefriends/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_7 || [];
function gz$gwx45_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'top-bar'])
Z([a,[3,'padding-top: '],[[7],[3,'statusBarHeight']],[3,'px']])
Z([[7],[3,'firstStack']])
Z([3,'goBack'])
Z([3,'ifont-home'])
Z(z[4])
Z([3,'ifont-arr'])
Z([a,[3,'top '],[[2,'?:'],[[7],[3,'isIphoneX']],[1,'iphoneX'],[1,'']],[3,' '],[[2,'?:'],[[2,'==='],[[7],[3,'hideJifenFlag']],[1,0]],[1,'top-for-jifen'],[1,'']]])
Z([3,'toggleShowRulePrompt'])
Z([3,'txt-rule'])
Z([3,'show'])
Z([3,'说明'])
Z([[2,'==='],[[7],[3,'hideJifenFlag']],[1,0]])
Z([3,'goJifenIndexPage'])
Z([3,'txt-rule text-jifen'])
Z(z[11])
Z([3,'助力积分'])
Z([[7],[3,'isLoadFinish']])
Z([3,'wrap'])
Z([3,'white-box rob-box'])
Z([3,'rob-hd'])
Z([3,'tit'])
Z([a,[[7],[3,'currentLevel']],[3,'抢票中']])
Z([3,'txt'])
Z([[6],[[7],[3,'accePacketInfo']],[3,'SpeedLevelDesc']])
Z([3,'rob-line'])
Z([3,'rob-cur'])
Z([a,[3,'width:'],[[2,'?:'],[[2,'>'],[[2,'-'],[[6],[[7],[3,'accePacketInfo']],[3,'LightningLevel']],[1,1]],[1,0]],[[2,'*'],[1,20],[[2,'-'],[[6],[[7],[3,'accePacketInfo']],[3,'LightningLevel']],[1,1]]],[1,5]],[3,'%']])
Z([3,'rob-type'])
Z([3,'item'])
Z([3,'低速'])
Z(z[30])
Z([3,'快速'])
Z(z[30])
Z([3,'高速'])
Z(z[30])
Z([3,'极速'])
Z(z[30])
Z([3,'光速'])
Z(z[30])
Z([3,'VIP'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'hideShareFlag']],[1,0]],[[2,'!'],[[7],[3,'closeInviteRobShare']]]])
Z([3,'rob-bd'])
Z([[2,'!'],[[7],[3,'closeInviteRobShare']]])
Z([3,'rob-status'])
Z(z[30])
Z([3,'\n          已获取助力包\n          '])
Z([3,'strong'])
Z([a,[[6],[[7],[3,'accePacketInfo']],[3,'FlowPacketCount']],[3,'份']])
Z([3,'btn-jifen'])
Z([3,'inviteRob'])
Z([3,'btn-invite'])
Z([3,'邀请好友助力'])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'hideShareFlag']],[1,0]],[[2,'!'],[[7],[3,'closeInviteRobShare']]]])
Z(z[43])
Z([[7],[3,'hasRejectAlbum']])
Z([3,'reAuthorize'])
Z(z[52])
Z([3,'openSetting'])
Z([3,'\n        保存图片去分享\n      '])
Z([3,'onClickSaveSharePost'])
Z(z[52])
Z([3,'保存图片去分享'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'subOrderId']]],[[7],[3,'showMarketComponent']]])
Z([[7],[3,'showMarketComponent']])
Z([3,'getMoreAssistTaskList'])
Z([3,'userAcceptMoreAssistTaskPrize'])
Z([3,'O90YP7E27F'])
Z([3,'224012'])
Z([[9],[[8],'secondId',[[2,'+'],[[7],[3,'oid']],[1,'']]],[[8],'secondType',[1,1]]])
Z([3,'task_trn_wechat_qp_1'])
Z(z[0])
Z([3,'loading-box'])
Z([3,'loading-circle'])
Z([3,'loading-light'])
Z([[2,'||'],[[2,'||'],[[7],[3,'showRulesPrompt']],[[7],[3,'showRobPrompt']]],[[7],[3,'showShareImage']]])
Z([3,'closeRobSharePrompt'])
Z([3,'backmask active'])
Z([a,[3,'pop-botm '],[[2,'?:'],[[7],[3,'showRobPrompt']],[1,'active'],[1,'']]])
Z([3,'pop-share'])
Z([3,'share-bd'])
Z([[2,'!=='],[[7],[3,'hideShareFlag']],[1,2]])
Z(z[30])
Z(z[56])
Z(z[57])
Z([3,'share'])
Z(z[59])
Z([3,'//pic.c-ctrip.com/train/wechat/inviterob/icon-pyq.png'])
Z([3,'saveAndShowPost'])
Z(z[86])
Z([3,'c_train_wx_invite_sharebtn_post'])
Z(z[88])
Z(z[24])
Z([3,'分享到朋友圈'])
Z([[2,'!=='],[[7],[3,'hideShareFlag']],[1,1]])
Z(z[30])
Z([3,'onClickShareFriend'])
Z(z[86])
Z([3,'c_train_wx_invite_robsuccess_jl_acce'])
Z([3,'robtaskshare'])
Z(z[86])
Z([3,'//pic.c-ctrip.com/train/wechat/inviterob/icon-wechat.png'])
Z(z[24])
Z([3,'分享到微信群'])
Z([[7],[3,'showShareImage']])
Z([3,'pop-share-qrcode'])
Z([3,'pop-share-qrcode-bd'])
Z([3,'widthFix'])
Z([[7],[3,'sharePic']])
Z([3,'info'])
Z([3,'图片已保存至手机，快去分享吧'])
Z([3,'hideShareImage'])
Z([3,'ifont-closed'])
Z([[7],[3,'showRulesPrompt']])
Z([3,'pop-rule-mid pop-rule active'])
Z(z[22])
Z(z[12])
Z([3,'pop-rule-bd'])
Z([[7],[3,'ruleList']])
Z(z[24])
Z([a,[[7],[3,'item']]])
Z(z[9])
Z(z[113])
Z([[2,'==='],[[7],[3,'showMask']],[1,'assistTaskReceived']])
Z([[9],[[9],[[8],'taskRwardInfo',[[7],[3,'taskRwardInfo']]],[[8],'taskCountDownText',[[7],[3,'taskCountDownText']]]],[[8],'showMask',[[7],[3,'showMask']]]])
Z([3,'rob-coupon-pop'])
Z([[2,'==='],[[7],[3,'showMask']],[1,'assistTaskSucceed']])
Z([[9],[[8],'taskRwardInfo',[[7],[3,'taskRwardInfo']]],[[8],'showMask',[[7],[3,'showMask']]]])
Z(z[126])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_7=true;
var x=['./pages/train/inviterob/inviterob.wxml','../common/components/robCouponPop/robCouponPop.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_7_1()
var lKO=e_[x[0]].i
_ai(lKO,x[1],e_,x[0],1,1)
var oRO=_n('perinfo-protect-float')
_rz(z,oRO,'forceExitMiniapp',0,e,s,gg)
_(r,oRO)
var fSO=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cTO=_v()
_(fSO,cTO)
if(_oz(z,3,e,s,gg)){cTO.wxVkey=1
var hUO=_mz(z,'text',['bindtap',4,'class',1],[],e,s,gg)
_(cTO,hUO)
}
else{cTO.wxVkey=2
var oVO=_mz(z,'text',['bindtap',6,'class',1],[],e,s,gg)
_(cTO,oVO)
}
cTO.wxXCkey=1
_(r,fSO)
var cWO=_n('view')
_rz(z,cWO,'class',8,e,s,gg)
var lYO=_mz(z,'view',['bindtap',9,'class',1,'data-type',2],[],e,s,gg)
var aZO=_oz(z,12,e,s,gg)
_(lYO,aZO)
_(cWO,lYO)
var oXO=_v()
_(cWO,oXO)
if(_oz(z,13,e,s,gg)){oXO.wxVkey=1
var t1O=_mz(z,'view',['bindtap',14,'class',1,'data-type',2],[],e,s,gg)
var e2O=_oz(z,17,e,s,gg)
_(t1O,e2O)
_(oXO,t1O)
}
oXO.wxXCkey=1
_(r,cWO)
var aLO=_v()
_(r,aLO)
if(_oz(z,18,e,s,gg)){aLO.wxVkey=1
var b3O=_n('view')
_rz(z,b3O,'class',19,e,s,gg)
var x5O=_n('view')
_rz(z,x5O,'class',20,e,s,gg)
var c8O=_n('view')
_rz(z,c8O,'class',21,e,s,gg)
var h9O=_n('view')
_rz(z,h9O,'class',22,e,s,gg)
var o0O=_oz(z,23,e,s,gg)
_(h9O,o0O)
_(c8O,h9O)
var cAP=_n('view')
_rz(z,cAP,'class',24,e,s,gg)
var oBP=_n('rich-text')
_rz(z,oBP,'nodes',25,e,s,gg)
_(cAP,oBP)
_(c8O,cAP)
var lCP=_n('view')
_rz(z,lCP,'class',26,e,s,gg)
var aDP=_mz(z,'view',['class',27,'style',1],[],e,s,gg)
_(lCP,aDP)
_(c8O,lCP)
var tEP=_n('view')
_rz(z,tEP,'class',29,e,s,gg)
var eFP=_n('view')
_rz(z,eFP,'class',30,e,s,gg)
var bGP=_oz(z,31,e,s,gg)
_(eFP,bGP)
_(tEP,eFP)
var oHP=_n('view')
_rz(z,oHP,'class',32,e,s,gg)
var xIP=_oz(z,33,e,s,gg)
_(oHP,xIP)
_(tEP,oHP)
var oJP=_n('view')
_rz(z,oJP,'class',34,e,s,gg)
var fKP=_oz(z,35,e,s,gg)
_(oJP,fKP)
_(tEP,oJP)
var cLP=_n('view')
_rz(z,cLP,'class',36,e,s,gg)
var hMP=_oz(z,37,e,s,gg)
_(cLP,hMP)
_(tEP,cLP)
var oNP=_n('view')
_rz(z,oNP,'class',38,e,s,gg)
var cOP=_oz(z,39,e,s,gg)
_(oNP,cOP)
_(tEP,oNP)
var oPP=_n('view')
_rz(z,oPP,'class',40,e,s,gg)
var lQP=_oz(z,41,e,s,gg)
_(oPP,lQP)
_(tEP,oPP)
_(c8O,tEP)
_(x5O,c8O)
var o6O=_v()
_(x5O,o6O)
if(_oz(z,42,e,s,gg)){o6O.wxVkey=1
var aRP=_n('view')
_rz(z,aRP,'class',43,e,s,gg)
var tSP=_v()
_(aRP,tSP)
if(_oz(z,44,e,s,gg)){tSP.wxVkey=1
var eTP=_n('view')
_rz(z,eTP,'class',45,e,s,gg)
var bUP=_n('view')
_rz(z,bUP,'class',46,e,s,gg)
var oVP=_oz(z,47,e,s,gg)
_(bUP,oVP)
var xWP=_n('text')
_rz(z,xWP,'class',48,e,s,gg)
var oXP=_oz(z,49,e,s,gg)
_(xWP,oXP)
_(bUP,xWP)
_(eTP,bUP)
_(tSP,eTP)
}
var fYP=_n('view')
_rz(z,fYP,'class',50,e,s,gg)
var cZP=_mz(z,'button',['bindtap',51,'class',1],[],e,s,gg)
var h1P=_oz(z,53,e,s,gg)
_(cZP,h1P)
_(fYP,cZP)
_(aRP,fYP)
tSP.wxXCkey=1
_(o6O,aRP)
}
var f7O=_v()
_(x5O,f7O)
if(_oz(z,54,e,s,gg)){f7O.wxVkey=1
var o2P=_n('view')
_rz(z,o2P,'class',55,e,s,gg)
var c3P=_v()
_(o2P,c3P)
if(_oz(z,56,e,s,gg)){c3P.wxVkey=1
var o4P=_mz(z,'button',['bindopensetting',57,'class',1,'openType',2],[],e,s,gg)
var l5P=_oz(z,60,e,s,gg)
_(o4P,l5P)
_(c3P,o4P)
}
else{c3P.wxVkey=2
var a6P=_mz(z,'button',['bindtap',61,'class',1],[],e,s,gg)
var t7P=_oz(z,63,e,s,gg)
_(a6P,t7P)
_(c3P,a6P)
}
c3P.wxXCkey=1
_(f7O,o2P)
}
o6O.wxXCkey=1
f7O.wxXCkey=1
_(b3O,x5O)
var o4O=_v()
_(b3O,o4O)
if(_oz(z,64,e,s,gg)){o4O.wxVkey=1
var e8P=_v()
_(o4O,e8P)
if(_oz(z,65,e,s,gg)){e8P.wxVkey=1
var b9P=_mz(z,'taskList',['bind:getTaskList',66,'bind:userAcceptPrize',1,'channelCodeStr',2,'compid',3,'orderData',4,'tempid',5,'trainMaster',6],[],e,s,gg)
_(e8P,b9P)
}
e8P.wxXCkey=1
e8P.wxXCkey=3
}
o4O.wxXCkey=1
o4O.wxXCkey=3
_(aLO,b3O)
}
else{aLO.wxVkey=2
var o0P=_n('view')
_rz(z,o0P,'class',73,e,s,gg)
var xAQ=_n('view')
_rz(z,xAQ,'class',74,e,s,gg)
_(o0P,xAQ)
var oBQ=_n('view')
_rz(z,oBQ,'class',75,e,s,gg)
_(o0P,oBQ)
_(aLO,o0P)
}
var tMO=_v()
_(r,tMO)
if(_oz(z,76,e,s,gg)){tMO.wxVkey=1
var fCQ=_mz(z,'view',['bindtap',77,'class',1],[],e,s,gg)
_(tMO,fCQ)
}
var cDQ=_n('view')
_rz(z,cDQ,'class',79,e,s,gg)
var hEQ=_n('view')
_rz(z,hEQ,'class',80,e,s,gg)
var oFQ=_n('view')
_rz(z,oFQ,'class',81,e,s,gg)
var cGQ=_v()
_(oFQ,cGQ)
if(_oz(z,82,e,s,gg)){cGQ.wxVkey=1
var lIQ=_n('view')
_rz(z,lIQ,'class',83,e,s,gg)
var aJQ=_v()
_(lIQ,aJQ)
if(_oz(z,84,e,s,gg)){aJQ.wxVkey=1
var tKQ=_mz(z,'button',['bindopensetting',85,'class',1,'openType',2],[],e,s,gg)
var eLQ=_n('image')
_rz(z,eLQ,'src',88,e,s,gg)
_(tKQ,eLQ)
_(aJQ,tKQ)
}
else{aJQ.wxVkey=2
var bMQ=_mz(z,'button',['bindtap',89,'class',1,'data-ubt-key',2],[],e,s,gg)
var oNQ=_n('image')
_rz(z,oNQ,'src',92,e,s,gg)
_(bMQ,oNQ)
_(aJQ,bMQ)
}
var xOQ=_n('view')
_rz(z,xOQ,'class',93,e,s,gg)
var oPQ=_oz(z,94,e,s,gg)
_(xOQ,oPQ)
_(lIQ,xOQ)
aJQ.wxXCkey=1
_(cGQ,lIQ)
}
var oHQ=_v()
_(oFQ,oHQ)
if(_oz(z,95,e,s,gg)){oHQ.wxVkey=1
var fQQ=_n('view')
_rz(z,fQQ,'class',96,e,s,gg)
var cRQ=_mz(z,'button',['bindtap',97,'class',1,'data-ubt-key',2,'id',3,'openType',4],[],e,s,gg)
var hSQ=_n('image')
_rz(z,hSQ,'src',102,e,s,gg)
_(cRQ,hSQ)
_(fQQ,cRQ)
var oTQ=_n('view')
_rz(z,oTQ,'class',103,e,s,gg)
var cUQ=_oz(z,104,e,s,gg)
_(oTQ,cUQ)
_(fQQ,oTQ)
_(oHQ,fQQ)
}
cGQ.wxXCkey=1
oHQ.wxXCkey=1
_(hEQ,oFQ)
_(cDQ,hEQ)
_(r,cDQ)
var eNO=_v()
_(r,eNO)
if(_oz(z,105,e,s,gg)){eNO.wxVkey=1
var oVQ=_n('view')
_rz(z,oVQ,'class',106,e,s,gg)
var lWQ=_n('view')
_rz(z,lWQ,'class',107,e,s,gg)
var aXQ=_mz(z,'image',['mode',108,'src',1],[],e,s,gg)
_(lWQ,aXQ)
_(oVQ,lWQ)
var tYQ=_n('view')
_rz(z,tYQ,'class',110,e,s,gg)
var eZQ=_oz(z,111,e,s,gg)
_(tYQ,eZQ)
_(oVQ,tYQ)
var b1Q=_mz(z,'text',['bindtap',112,'class',1],[],e,s,gg)
_(oVQ,b1Q)
_(eNO,oVQ)
}
var bOO=_v()
_(r,bOO)
if(_oz(z,114,e,s,gg)){bOO.wxVkey=1
var o2Q=_n('view')
_rz(z,o2Q,'class',115,e,s,gg)
var x3Q=_n('view')
_rz(z,x3Q,'class',116,e,s,gg)
var o4Q=_oz(z,117,e,s,gg)
_(x3Q,o4Q)
_(o2Q,x3Q)
var f5Q=_n('view')
_rz(z,f5Q,'class',118,e,s,gg)
var c6Q=_v()
_(f5Q,c6Q)
var h7Q=function(c9Q,o8Q,o0Q,gg){
var aBR=_n('view')
_rz(z,aBR,'class',120,c9Q,o8Q,gg)
var tCR=_oz(z,121,c9Q,o8Q,gg)
_(aBR,tCR)
_(o0Q,aBR)
return o0Q
}
c6Q.wxXCkey=2
_2z(z,119,h7Q,e,s,gg,c6Q,'item','index','')
_(o2Q,f5Q)
var eDR=_mz(z,'text',['bindtap',122,'class',1],[],e,s,gg)
_(o2Q,eDR)
_(bOO,o2Q)
}
var oPO=_v()
_(r,oPO)
if(_oz(z,124,e,s,gg)){oPO.wxVkey=1
var bER=_v()
_(oPO,bER)
var oFR=_oz(z,126,e,s,gg)
var xGR=_gd(x[0],oFR,e_,d_)
if(xGR){
var oHR=_1z(z,125,e,s,gg) || {}
var cur_globalf=gg.f
bER.wxXCkey=3
xGR(oHR,oHR,bER,gg)
gg.f=cur_globalf
}
else _w(oFR,x[0],122,16)
}
var xQO=_v()
_(r,xQO)
if(_oz(z,127,e,s,gg)){xQO.wxVkey=1
var fIR=_v()
_(xQO,fIR)
var cJR=_oz(z,129,e,s,gg)
var hKR=_gd(x[0],cJR,e_,d_)
if(hKR){
var oLR=_1z(z,128,e,s,gg) || {}
var cur_globalf=gg.f
fIR.wxXCkey=3
hKR(oLR,oLR,fIR,gg)
gg.f=cur_globalf
}
else _w(cJR,x[0],126,16)
}
var cMR=_mz(z,'view',['bindanimationend',130,'class',1],[],e,s,gg)
_(r,cMR)
aLO.wxXCkey=1
aLO.wxXCkey=3
tMO.wxXCkey=1
eNO.wxXCkey=1
bOO.wxXCkey=1
oPO.wxXCkey=1
xQO.wxXCkey=1
lKO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/inviterob/inviterob.wxml'] = [$gwx45_XC_7, './pages/train/inviterob/inviterob.wxml'];else __wxAppCode__['pages/train/inviterob/inviterob.wxml'] = $gwx45_XC_7( './pages/train/inviterob/inviterob.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/inviterob/inviterob.wxss'] = setCssToHead([[2,"./pages/train/common/pop-box.wxss"],[2,"./pages/train/common/iconfont.wxss"],[2,"./pages/train/common/components/robCouponPop/robCouponPop.wxss"],"wx-button::after{border:0}\n.",[1],"torage{color:#f60}\nbody::before{background:-webkit-linear-gradient(top,#051157,#040776 55%,rgba(4,0,137,0) 95%);content:\x22\x22;height:",[0,710],";left:0;position:absolute;right:0;top:0}\n.",[1],"top-bar{color:#fff;height:",[0,88],";left:0;padding-right:",[0,88],";padding-top:",[0,40],";position:fixed;right:0;top:0;z-index:10}\n.",[1],"top-bar .",[1],"ifont-arr{height:",[0,88],";line-height:",[0,88],";transform:rotate(180deg)}\n.",[1],"top-bar .",[1],"ifont-arr,.",[1],"top-bar .",[1],"ifont-home{display:block;font-size:",[0,36],";position:relative;text-align:center;width:",[0,88],";z-index:2}\n.",[1],"top-bar .",[1],"ifont-home{height:",[0,70],";line-height:",[0,70],"}\n.",[1],"top{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/8yue/zhuli/img-1.png) no-repeat;background-size:100% ",[0,832],";height:",[0,832],";position:relative}\n.",[1],"top.",[1],"iphoneX{background:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/8yue/zhuli/img-1.png) no-repeat;background-size:100% 100%;height:",[0,880],"}\n.",[1],"top-for-jifen{background-image:url(https://images3.c-ctrip.com/train/2023-3/zengzhang/12yue/jifen/img.png)!important}\n.",[1],"top .",[1],"txt-rule{background:#3148e1;border-radius:",[0,38]," 0 0 ",[0,38],";color:#fff;font-size:",[0,22],";line-height:",[0,38],";padding:0 ",[0,10]," 0 ",[0,16],";position:absolute;right:0;top:",[0,180],"}\n.",[1],"top .",[1],"text-jifen{top:",[0,230],"}\n.",[1],"wrap{margin-top:",[0,-476],";padding:0 ",[0,16]," ",[0,32],";position:relative;z-index:2}\n.",[1],"white-box{background:#fff;border-radius:0 0 8px 8px;margin-top:",[0,60],";overflow:hidden}\n.",[1],"rob-box{border-radius:",[0,8],"}\n.",[1],"rob-hd{background:-webkit-linear-gradient(top,hsla(0,0%,100%,0),#f7faff);padding:",[0,40],"}\n.",[1],"rob-hd .",[1],"tit{font-size:",[0,34],";font-weight:600;line-height:",[0,50],";text-align:center}\n.",[1],"rob-hd .",[1],"txt{color:#999;font-size:",[0,22],";line-height:",[0,28],";margin-top:2px;text-align:center}\n.",[1],"rob-hd .",[1],"rob-line{background:#eef1f6;border-radius:",[0,12],";height:",[0,12],";margin-top:",[0,30],";position:relative}\n.",[1],"rob-hd .",[1],"rob-line .",[1],"rob-cur{background:-webkit-linear-gradient(left,#ffa50a,#f70);border-radius:",[0,12],";height:",[0,12],";left:0;position:absolute;top:0}\n.",[1],"rob-hd .",[1],"rob-type{display:flex;margin-top:",[0,20],"}\n.",[1],"rob-hd .",[1],"rob-type .",[1],"item{color:#999;flex:1;font-size:",[0,22],";line-height:",[0,24],";text-align:center}\n.",[1],"rob-hd .",[1],"rob-type .",[1],"item:first-child{flex:.5;text-align:left}\n.",[1],"rob-hd .",[1],"rob-type .",[1],"item:last-child{flex:.5;text-align:right}\n.",[1],"rob-bd{padding:",[0,40]," ",[0,40]," ",[0,24],"}\n.",[1],"rob-status{display:flex;margin-bottom:",[0,36],"}\n.",[1],"rob-status .",[1],"item{flex:1;font-size:",[0,26],";line-height:",[0,36],";position:relative;text-align:center}\n.",[1],"rob-status .",[1],"item::after{background:#d9d9d9;content:\x22\x22;height:",[0,22],";position:absolute;right:0;top:50%;transform:translateY(-50%);width:",[0,1],"}\n.",[1],"rob-status .",[1],"item:last-child::after{display:none}\n.",[1],"rob-status .",[1],"strong{font-weight:600;margin-left:",[0,6],"}\n.",[1],"rob-bd .",[1],"btn-invite{background:-webkit-linear-gradient(left,#00a7fa 5%,#0076f5);border-radius:4px;color:#fff;font-size:",[0,34],";font-weight:500;height:",[0,88],";line-height:",[0,88],"}\n.",[1],"rob-bd .",[1],"txt{color:#999;font-size:",[0,24],";line-height:",[0,30],";margin-top:",[0,24],";text-align:center}\n.",[1],"btn-jifen .",[1],"tag-jifen{background:linear-gradient(-90deg,#f70,#ffa50a);border-radius:",[0,36]," ",[0,36]," ",[0,36]," 0;color:#fff;font-size:",[0,20],";line-height:",[0,32],";padding:0 ",[0,12],";position:absolute;right:0;top:",[0,-20],"}\n.",[1],"btn-jifen{position:relative}\n.",[1],"htit{font-size:",[0,40],";font-weight:600;line-height:",[0,48],";margin:",[0,48]," ",[0,16]," ",[0,24],"}\n.",[1],"share-box{padding:",[0,40],"}\n.",[1],"share-box .",[1],"item{align-items:center;display:flex;height:",[0,84],";margin-bottom:",[0,56],"}\n.",[1],"share-box .",[1],"item:last-child{margin-bottom:0}\n.",[1],"share-box wx-image{height:",[0,64],";margin-right:",[0,16],";width:",[0,64],"}\n.",[1],"share-box .",[1],"cont{flex:1}\n.",[1],"share-box .",[1],"btn-add{background:-webkit-linear-gradient(left,#00a7fa 5%,#0076f5);border-radius:4px;color:#fff;font-size:",[0,26],";font-weight:600;height:",[0,60],";line-height:",[0,60],";margin-left:",[0,16],";padding:0;width:",[0,144],"}\n.",[1],"share-box .",[1],"tit{font-size:",[0,30],";font-weight:600;line-height:",[0,36],"}\n.",[1],"share-box .",[1],"txt{color:#999;font-size:",[0,24],";line-height:",[0,36],"}\n.",[1],"share-box .",[1],"btn-add[disabled]{background:#eee;color:#999;font-weight:400}\n.",[1],"share-box .",[1],"btn-get{background:#fff;border:1px solid #0086f6;border-radius:4px;color:#0086f6;font-size:",[0,26],";height:",[0,60],";line-height:",[0,56],";margin-left:",[0,16],";padding:0;width:",[0,144],"}\n.",[1],"share-box .",[1],"btn-rec{background:linear-gradient(-90deg,#0076f5,#00a7fa);border-radius:4px 4px 4px 4px;color:#fff;font-family:PingFangSC-Medium;font-size:",[0,24],";font-weight:500;height:",[0,60],";line-height:",[0,60],";margin:0;padding:0;width:",[0,128],"}\n.",[1],"pop-rule-mid{background:#fff;border-radius:",[0,16],";box-sizing:border-box;left:50%;position:fixed;top:50%;transform:translate(-50%,-50%);width:",[0,600],";z-index:1000}\n.",[1],"pop-rule-mid.",[1],"bargainRule{z-index:1001}\n.",[1],"pop-rule-mid.",[1],"active{display:block}\n.",[1],"pop-rule-mid .",[1],"ifont-closed{bottom:",[0,-140],";color:#fff;font-size:",[0,68],";height:",[0,80],";left:50%;line-height:",[0,80],";position:absolute;text-align:center;transform:translateX(-50%);width:",[0,80],"}\n.",[1],"pop-share{padding:",[0,40]," ",[0,96]," ",[0,80],"}\n.",[1],"pop-share .",[1],"tit{font-size:",[0,30],";font-weight:600;line-height:",[0,40],";text-align:center}\n.",[1],"pop-share .",[1],"share-bd{display:flex;margin-top:",[0,64],"}\n.",[1],"pop-share .",[1],"share-bd .",[1],"item{flex:1;text-align:center}\n.",[1],"pop-share .",[1],"share-bd wx-image{height:",[0,96],";width:",[0,96],"}\n.",[1],"pop-share .",[1],"share-bd .",[1],"txt{font-size:",[0,24],";line-height:",[0,30],";margin-top:",[0,20],"}\n.",[1],"pop-ribbon{background:url(//pic.c-ctrip.com/train/wechat/inviterob/pop-ribbon.png) no-repeat;background-size:cover;box-sizing:border-box;color:#fff;font-size:",[0,28],";font-weight:600;height:",[0,132],";left:50%;padding-top:",[0,36],";position:absolute;text-align:center;top:",[0,-60],";transform:translateX(-50%);width:",[0,562],"}\n.",[1],"pop-ribbon + .",[1],"pop-share{padding-top:",[0,120],"}\n.",[1],"pop-rule{padding-top:",[0,40],"}\n.",[1],"pop-rule::after{background:-webkit-linear-gradient(top,hsla(0,0%,100%,0),#fff 80%);border-radius:0 0 ",[0,16]," ",[0,16],";bottom:0;content:\x22\x22;height:",[0,140],";left:0;position:absolute;right:0;z-index:5}\n.",[1],"pop-rule .",[1],"tit{font-size:",[0,40],";font-weight:600;text-align:center}\n.",[1],"pop-rule-bd{-webkit-overflow-scrolling:touch;box-sizing:border-box;max-height:",[0,640],";overflow-y:auto;padding:",[0,40],"}\n.",[1],"pop-rule-bd .",[1],"txt{color:#666;font-size:",[0,26],";line-height:",[0,40],";margin-bottom:",[0,36],"}\n.",[1],"pop-rule .",[1],"ifont-closed{bottom:-4.5rem;color:#fff;font-size:2rem;left:50%;position:absolute;transform:translateX(-50%)}\nwx-button.",[1],"share{background-color:initial;line-height:1}\n.",[1],"loading-box{background:#efefef;bottom:0;left:0;position:fixed;right:0;top:0;z-index:10000}\n.",[1],"loading-gif{background:url(https://images3.c-ctrip.com/train/wxapp/loading.gif) no-repeat;background-size:cover}\n.",[1],"loading-circle,.",[1],"loading-gif{height:",[0,116],";left:50%;margin:",[0,-58]," 0 0 ",[0,-58],";position:absolute;top:50%;width:",[0,116],"}\n.",[1],"loading-circle{-webkit-animation:circle 1s ease-in-out 0s infinite;animation:circle 1s ease-in-out 0s infinite;background:url(https://images3.c-ctrip.com/train/wxapp/loading.png) no-repeat;background-size:",[0,170]," ",[0,116],"}\n.",[1],"loading-light{-webkit-animation:light 1s ease-in-out 0s infinite;animation:light 1s ease-in-out 0s infinite;background:url(https://images3.c-ctrip.com/train/wxapp/loading.png) no-repeat ",[0,-120]," 0;background-size:",[0,170]," ",[0,116],";height:",[0,60],";left:50%;margin:",[0,-30]," 0 0 ",[0,-25],";position:absolute;top:50%;width:",[0,50],"}\n.",[1],"pop-share-qrcode{left:50%;position:fixed;top:40%;transform:translate(-50%,-50%);z-index:3002}\n.",[1],"pop-share-qrcode-bd{box-sizing:border-box;padding:",[0,4]," ",[0,80]," ",[0,38]," ",[0,84],"}\n.",[1],"pop-share-qrcode .",[1],"info{color:#fff;font-size:",[0,26],";margin-top:",[0,-10],";text-align:center}\n.",[1],"pop-share-qrcode .",[1],"ifont-closed{bottom:",[0,-160],";color:#fff;font-size:",[0,64],";height:",[0,80],";left:50%;line-height:",[0,80],";position:absolute;text-align:center;transform:translateX(-50%);width:",[0,80],"}\n@-webkit-keyframes circle{0%{opacity:1;-webkit-transform:rotate(0deg)}\n100%{opacity:0;-webkit-transform:rotate(-1turn)}\n}@keyframes circle{0%{opacity:1;transform:rotate(0deg)}\n100%{opacity:0;transform:rotate(-1turn)}\n}@-webkit-keyframes light{0%{-webkit-transform:scale(.85)}\n50%{opacity:1;-webkit-transform:scale(1.05)}\n75%{-webkit-transform:scale(1)}\n100%{opacity:0;-webkit-transform:scale(1)}\n}@keyframes light{0%{transform:scale(.85)}\n50%{opacity:1;transform:scale(1.05)}\n75%{transform:scale(1)}\n100%{opacity:0;transform:scale(1)}\n}",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/inviterob/inviterob.wxss:1:2081)",{path:"./pages/train/inviterob/inviterob.wxss"});
}$gwx45_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_8 || [];
function gz$gwx45_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_8=true;
var x=['./pages/train/journey/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_8_1()
var lOR=e_[x[0]].i
_ai(lOR,x[1],e_,x[0],1,1)
var aPR=_v()
_(r,aPR)
var tQR=_oz(z,0,e,s,gg)
var eRR=_gd(x[0],tQR,e_,d_)
if(eRR){
var bSR={}
var cur_globalf=gg.f
aPR.wxXCkey=3
eRR(bSR,bSR,aPR,gg)
gg.f=cur_globalf
}
else _w(tQR,x[0],2,14)
lOR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/journey/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_8, './pages/train/journey/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/journey/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_8( './pages/train/journey/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/journey/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/journey/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/journey/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_9 || [];
function gz$gwx45_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_9=true;
var x=['./pages/train/list/list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_9_1()
var xUR=_n('text')
_(r,xUR)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/list/list.wxml'] = [$gwx45_XC_9, './pages/train/list/list.wxml'];else __wxAppCode__['pages/train/list/list.wxml'] = $gwx45_XC_9( './pages/train/list/list.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/list/list.wxss'] = setCssToHead([],undefined,{path:"./pages/train/list/list.wxss"});
}$gwx45_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_10 || [];
function gz$gwx45_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_10=true;
var x=['./pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_10_1()
var fWR=e_[x[0]].i
_ai(fWR,x[1],e_,x[0],1,1)
var cXR=_v()
_(r,cXR)
var hYR=_oz(z,0,e,s,gg)
var oZR=_gd(x[0],hYR,e_,d_)
if(oZR){
var c1R={}
var cur_globalf=gg.f
cXR.wxXCkey=3
oZR(c1R,c1R,cXR,gg)
gg.f=cur_globalf
}
else _w(hYR,x[0],2,14)
fWR.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_10, './pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_10( './pages/train/login12306/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/login12306/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/login12306/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/login12306/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_11 || [];
function gz$gwx45_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_11=true;
var x=['./pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_11_1()
var l3R=e_[x[0]].i
_ai(l3R,x[1],e_,x[0],1,1)
var a4R=_v()
_(r,a4R)
var t5R=_oz(z,0,e,s,gg)
var e6R=_gd(x[0],t5R,e_,d_)
if(e6R){
var b7R={}
var cur_globalf=gg.f
a4R.wxXCkey=3
e6R(b7R,b7R,a4R,gg)
gg.f=cur_globalf
}
else _w(t5R,x[0],2,14)
l3R.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml'] = [$gwx45_XC_11, './pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml'] = $gwx45_XC_11( './pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages0/unlimitQRCode0/unlimitQRCode.wxss"});
}$gwx45_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_12 || [];
function gz$gwx45_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canWebView']])
Z([[7],[3,'url']])
Z([3,'webPostMessage'])
Z(z[1])
Z([a,[[7],[3,'wsg']]])
Z([3,'亲爱的用户，您的微信版本太低啦，快去升级微信把'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_12=true;
var x=['./pages/train/authorise/web/web.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_12_1()
var x9R=_n('view')
var o0R=_v()
_(x9R,o0R)
if(_oz(z,0,e,s,gg)){o0R.wxVkey=1
var fAS=_v()
_(o0R,fAS)
if(_oz(z,1,e,s,gg)){fAS.wxVkey=1
var cBS=_mz(z,'web-view',['bindmessage',2,'src',1],[],e,s,gg)
_(fAS,cBS)
}
else{fAS.wxVkey=2
var hCS=_n('view')
var oDS=_oz(z,4,e,s,gg)
_(hCS,oDS)
_(fAS,hCS)
}
fAS.wxXCkey=1
}
else{o0R.wxVkey=2
var cES=_n('view')
var oFS=_oz(z,5,e,s,gg)
_(cES,oFS)
_(o0R,cES)
}
o0R.wxXCkey=1
_(r,x9R)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/authorise/web/web.wxml'] = [$gwx45_XC_12, './pages/train/authorise/web/web.wxml'];else __wxAppCode__['pages/train/authorise/web/web.wxml'] = $gwx45_XC_12( './pages/train/authorise/web/web.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/authorise/web/web.wxss'] = setCssToHead([".",[1],"error{align-items:center;display:flex;flex-direction:column;padding:",[0,20],"}\n.",[1],"error__img{height:",[0,300],";width:",[0,300],"}\n.",[1],"error__msg{font-size:",[0,30],";text-align:center;width:",[0,600],"}\n",],undefined,{path:"./pages/train/authorise/web/web.wxss"});
}$gwx45_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_13 || [];
function gz$gwx45_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_13=true;
var x=['./pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_13_1()
var aHS=e_[x[0]].i
_ai(aHS,x[1],e_,x[0],1,1)
var tIS=_v()
_(r,tIS)
var eJS=_oz(z,0,e,s,gg)
var bKS=_gd(x[0],eJS,e_,d_)
if(bKS){
var oLS={}
var cur_globalf=gg.f
tIS.wxXCkey=3
bKS(oLS,oLS,tIS,gg)
gg.f=cur_globalf
}
else _w(eJS,x[0],2,14)
aHS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml'] = [$gwx45_XC_13, './pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml'] = $gwx45_XC_13( './pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages0/unlimitQRCode1/unlimitQRCode.wxss"});
}$gwx45_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_14 || [];
function gz$gwx45_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_14=true;
var x=['./pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_14_1()
var oNS=e_[x[0]].i
_ai(oNS,x[1],e_,x[0],1,1)
var fOS=_v()
_(r,fOS)
var cPS=_oz(z,0,e,s,gg)
var hQS=_gd(x[0],cPS,e_,d_)
if(hQS){
var oRS={}
var cur_globalf=gg.f
fOS.wxXCkey=3
hQS(oRS,oRS,fOS,gg)
gg.f=cur_globalf
}
else _w(cPS,x[0],2,14)
oNS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml'] = [$gwx45_XC_14, './pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml'] = $gwx45_XC_14( './pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages0/unlimitQRCode2/unlimitQRCode.wxss"});
}$gwx45_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_15 || [];
function gz$gwx45_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_15=true;
var x=['./pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_15_1()
var oTS=e_[x[0]].i
_ai(oTS,x[1],e_,x[0],1,1)
var lUS=_v()
_(r,lUS)
var aVS=_oz(z,0,e,s,gg)
var tWS=_gd(x[0],aVS,e_,d_)
if(tWS){
var eXS={}
var cur_globalf=gg.f
lUS.wxXCkey=3
tWS(eXS,eXS,lUS,gg)
gg.f=cur_globalf
}
else _w(aVS,x[0],2,14)
oTS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml'] = [$gwx45_XC_15, './pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml'] = $gwx45_XC_15( './pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages0/unlimitQRCode3/unlimitQRCode.wxss"});
}$gwx45_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_16 || [];
function gz$gwx45_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_16=true;
var x=['./pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_16_1()
var oZS=e_[x[0]].i
_ai(oZS,x[1],e_,x[0],1,1)
var x1S=_v()
_(r,x1S)
var o2S=_oz(z,0,e,s,gg)
var f3S=_gd(x[0],o2S,e_,d_)
if(f3S){
var c4S={}
var cur_globalf=gg.f
x1S.wxXCkey=3
f3S(c4S,c4S,x1S,gg)
gg.f=cur_globalf
}
else _w(o2S,x[0],2,14)
oZS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml'] = [$gwx45_XC_16, './pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml'] = $gwx45_XC_16( './pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages0/unlimitQRCode4/unlimitQRCode.wxss"});
}$gwx45_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_17 || [];
function gz$gwx45_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_17=true;
var x=['./pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_17_1()
var o6S=e_[x[0]].i
_ai(o6S,x[1],e_,x[0],1,1)
var c7S=_v()
_(r,c7S)
var o8S=_oz(z,0,e,s,gg)
var l9S=_gd(x[0],o8S,e_,d_)
if(l9S){
var a0S={}
var cur_globalf=gg.f
c7S.wxXCkey=3
l9S(a0S,a0S,c7S,gg)
gg.f=cur_globalf
}
else _w(o8S,x[0],2,14)
o6S.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml'] = [$gwx45_XC_17, './pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml'] = $gwx45_XC_17( './pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages1/unlimitQRCode0/unlimitQRCode.wxss"});
}$gwx45_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_18 || [];
function gz$gwx45_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_18=true;
var x=['./pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_18_1()
var eBT=e_[x[0]].i
_ai(eBT,x[1],e_,x[0],1,1)
var bCT=_v()
_(r,bCT)
var oDT=_oz(z,0,e,s,gg)
var xET=_gd(x[0],oDT,e_,d_)
if(xET){
var oFT={}
var cur_globalf=gg.f
bCT.wxXCkey=3
xET(oFT,oFT,bCT,gg)
gg.f=cur_globalf
}
else _w(oDT,x[0],2,14)
eBT.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml'] = [$gwx45_XC_18, './pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml'] = $gwx45_XC_18( './pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages1/unlimitQRCode1/unlimitQRCode.wxss"});
}$gwx45_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_19 || [];
function gz$gwx45_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_19=true;
var x=['./pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_19_1()
var cHT=e_[x[0]].i
_ai(cHT,x[1],e_,x[0],1,1)
var hIT=_v()
_(r,hIT)
var oJT=_oz(z,0,e,s,gg)
var cKT=_gd(x[0],oJT,e_,d_)
if(cKT){
var oLT={}
var cur_globalf=gg.f
hIT.wxXCkey=3
cKT(oLT,oLT,hIT,gg)
gg.f=cur_globalf
}
else _w(oJT,x[0],2,14)
cHT.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml'] = [$gwx45_XC_19, './pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml'] = $gwx45_XC_19( './pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages1/unlimitQRCode2/unlimitQRCode.wxss"});
}$gwx45_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_20 || [];
function gz$gwx45_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_20=true;
var x=['./pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_20_1()
var aNT=e_[x[0]].i
_ai(aNT,x[1],e_,x[0],1,1)
var tOT=_v()
_(r,tOT)
var ePT=_oz(z,0,e,s,gg)
var bQT=_gd(x[0],ePT,e_,d_)
if(bQT){
var oRT={}
var cur_globalf=gg.f
tOT.wxXCkey=3
bQT(oRT,oRT,tOT,gg)
gg.f=cur_globalf
}
else _w(ePT,x[0],2,14)
aNT.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml'] = [$gwx45_XC_20, './pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml'] = $gwx45_XC_20( './pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages1/unlimitQRCode3/unlimitQRCode.wxss"});
}$gwx45_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_21 || [];
function gz$gwx45_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_21=true;
var x=['./pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_21_1()
var oTT=e_[x[0]].i
_ai(oTT,x[1],e_,x[0],1,1)
var fUT=_v()
_(r,fUT)
var cVT=_oz(z,0,e,s,gg)
var hWT=_gd(x[0],cVT,e_,d_)
if(hWT){
var oXT={}
var cur_globalf=gg.f
fUT.wxXCkey=3
hWT(oXT,oXT,fUT,gg)
gg.f=cur_globalf
}
else _w(cVT,x[0],2,14)
oTT.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml'] = [$gwx45_XC_21, './pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml'] = $gwx45_XC_21( './pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxss:1:142)",{path:"./pages/train/midpages1/unlimitQRCode4/unlimitQRCode.wxss"});
}$gwx45_XC_22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_22 || [];
function gz$gwx45_XC_22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-page'])
Z([3,'btn-box'])
Z([3,'https://images3.c-ctrip.com/train/2021/app/V8.40.6/maipiao/img-renwu.png'])
Z([3,'btn-title'])
Z([a,[[7],[3,'title']]])
Z([3,'btn-subtitle'])
Z([a,[[7],[3,'subtitle']]])
Z([3,'closeWeapp'])
Z([3,'btn-spring'])
Z([3,'关闭'])
Z([3,'toTrainHome'])
Z(z[8])
Z([3,'回到首页'])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_22_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_22=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_22=true;
var x=['./pages/train/offlinePage/offlinePage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_22_1()
var oZT=_n('view')
_rz(z,oZT,'class',0,e,s,gg)
var l1T=_n('view')
_rz(z,l1T,'class',1,e,s,gg)
var a2T=_n('image')
_rz(z,a2T,'src',2,e,s,gg)
_(l1T,a2T)
var t3T=_n('view')
_rz(z,t3T,'class',3,e,s,gg)
var e4T=_oz(z,4,e,s,gg)
_(t3T,e4T)
_(l1T,t3T)
var b5T=_n('view')
_rz(z,b5T,'class',5,e,s,gg)
var o6T=_oz(z,6,e,s,gg)
_(b5T,o6T)
_(l1T,b5T)
var x7T=_mz(z,'button',['bindtap',7,'class',1],[],e,s,gg)
var o8T=_oz(z,9,e,s,gg)
_(x7T,o8T)
_(l1T,x7T)
var f9T=_mz(z,'button',['bindtap',10,'class',1],[],e,s,gg)
var c0T=_oz(z,12,e,s,gg)
_(f9T,c0T)
_(l1T,f9T)
_(oZT,l1T)
_(r,oZT)
var hAU=_mz(z,'view',['bindanimationend',13,'class',1],[],e,s,gg)
_(r,hAU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/offlinePage/offlinePage.wxml'] = [$gwx45_XC_22, './pages/train/offlinePage/offlinePage.wxml'];else __wxAppCode__['pages/train/offlinePage/offlinePage.wxml'] = $gwx45_XC_22( './pages/train/offlinePage/offlinePage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/offlinePage/offlinePage.wxss'] = setCssToHead([[2,"./pages/train/awakeMidPage/awakeMidPage.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/offlinePage/offlinePage.wxss:1:348)",{path:"./pages/train/offlinePage/offlinePage.wxss"});
}$gwx45_XC_23=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_23 || [];
function gz$gwx45_XC_23_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'share-page'])
Z([3,'btn-box'])
Z([[7],[3,'imgUrl']])
Z([3,'btn-title'])
Z([a,[[7],[3,'title']]])
Z([3,'btn-subtitle'])
Z([a,[[7],[3,'subtitle']]])
Z([3,'toOtherApp'])
Z([3,'btn-spring'])
Z([a,[[7],[3,'btnTxt']]])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_23_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_23=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_23=true;
var x=['./pages/train/awakeMidPage/awakeMidPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_23_1()
var cCU=_n('view')
_rz(z,cCU,'class',0,e,s,gg)
var oDU=_n('view')
_rz(z,oDU,'class',1,e,s,gg)
var lEU=_n('image')
_rz(z,lEU,'src',2,e,s,gg)
_(oDU,lEU)
var aFU=_n('view')
_rz(z,aFU,'class',3,e,s,gg)
var tGU=_oz(z,4,e,s,gg)
_(aFU,tGU)
_(oDU,aFU)
var eHU=_n('view')
_rz(z,eHU,'class',5,e,s,gg)
var bIU=_oz(z,6,e,s,gg)
_(eHU,bIU)
_(oDU,eHU)
var oJU=_mz(z,'button',['bindtap',7,'class',1],[],e,s,gg)
var xKU=_oz(z,9,e,s,gg)
_(oJU,xKU)
_(oDU,oJU)
_(cCU,oDU)
_(r,cCU)
var oLU=_mz(z,'view',['bindanimationend',10,'class',1],[],e,s,gg)
_(r,oLU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_23";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_23();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/awakeMidPage/awakeMidPage.wxml'] = [$gwx45_XC_23, './pages/train/awakeMidPage/awakeMidPage.wxml'];else __wxAppCode__['pages/train/awakeMidPage/awakeMidPage.wxml'] = $gwx45_XC_23( './pages/train/awakeMidPage/awakeMidPage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/awakeMidPage/awakeMidPage.wxss'] = setCssToHead([[2,"./pages/train/awakeMidPage/awakeMidPage.wxss"]],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/awakeMidPage/awakeMidPage.wxss:1:348)",{path:"./pages/train/awakeMidPage/awakeMidPage.wxss"});
}$gwx45_XC_24=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_24 || [];
function gz$gwx45_XC_24_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'book-loading'])
Z([3,'txt'])
Z([3,'正在为你生成订单详情，请耐心等待'])
Z([3,'loading-bar'])
Z([3,'icon-loading'])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_24_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_24=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_24=true;
var x=['./pages/train/orderdetail/orderdetail.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_24_1()
var cNU=_n('perinfo-protect-float')
_rz(z,cNU,'forceExitMiniapp',0,e,s,gg)
_(r,cNU)
var hOU=_n('view')
_rz(z,hOU,'class',1,e,s,gg)
var oPU=_n('view')
_rz(z,oPU,'class',2,e,s,gg)
var cQU=_oz(z,3,e,s,gg)
_(oPU,cQU)
_(hOU,oPU)
var oRU=_n('view')
_rz(z,oRU,'class',4,e,s,gg)
var lSU=_n('icon')
_rz(z,lSU,'class',5,e,s,gg)
_(oRU,lSU)
_(hOU,oRU)
_(r,hOU)
var aTU=_mz(z,'view',['bindanimationend',6,'class',1],[],e,s,gg)
_(r,aTU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_24";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_24();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/orderdetail/orderdetail.wxml'] = [$gwx45_XC_24, './pages/train/orderdetail/orderdetail.wxml'];else __wxAppCode__['pages/train/orderdetail/orderdetail.wxml'] = $gwx45_XC_24( './pages/train/orderdetail/orderdetail.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/orderdetail/orderdetail.wxss'] = setCssToHead(["body{background:#eef1f6!important}\n.",[1],"book-loading{background:#fff;bottom:0;left:0;position:fixed;right:0;text-align:center;top:0;z-index:3000}\n.",[1],"book-loading .",[1],"tit{font-size:",[0,44],";margin-top:35%}\n.",[1],"book-loading .",[1],"txt{color:#999;font-size:",[0,26],";margin-top:",[0,30],"}\n.",[1],"book-loading .",[1],"loading-bar{height:",[0,24],";margin:",[0,50]," auto;width:",[0,180],"}\n.",[1],"book-loading .",[1],"loading-bar .",[1],"icon-loading{-webkit-animation:train 1.5s infinite;animation:train 1.5s infinite;-webkit-animation-fill-mode:both;animation-fill-mode:both;background:url(\x22http://images3.c-ctrip.com/train/wxapp/icon-bupiao.png\x22) no-repeat;background-position:",[0,-180]," ",[0,-200],";background-size:",[0,750]," ",[0,280],";float:left;height:",[0,24],";width:",[0,180],"}\n@-webkit-keyframes train{0%{width:0}\n100%{width:100%}\n}@keyframes train{0%{width:0}\n100%{width:100%}\n}",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/orderdetail/orderdetail.wxss:1:1)",{path:"./pages/train/orderdetail/orderdetail.wxss"});
}$gwx45_XC_25=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_25 || [];
function gz$gwx45_XC_25_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_25_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_25=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_25=true;
var x=['./pages/train/orderdetail/ordinary/ordinary.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_25_1()
var eVU=_n('text')
_(r,eVU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_25";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_25();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/orderdetail/ordinary/ordinary.wxml'] = [$gwx45_XC_25, './pages/train/orderdetail/ordinary/ordinary.wxml'];else __wxAppCode__['pages/train/orderdetail/ordinary/ordinary.wxml'] = $gwx45_XC_25( './pages/train/orderdetail/ordinary/ordinary.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/orderdetail/ordinary/ordinary.wxss'] = setCssToHead([],undefined,{path:"./pages/train/orderdetail/ordinary/ordinary.wxss"});
}$gwx45_XC_26=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_26 || [];
function gz$gwx45_XC_26_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_26_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_26=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_26=true;
var x=['./pages/train/otherlist/otherlist.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_26_1()
var oXU=_n('text')
_(r,oXU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_26";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_26();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/otherlist/otherlist.wxml'] = [$gwx45_XC_26, './pages/train/otherlist/otherlist.wxml'];else __wxAppCode__['pages/train/otherlist/otherlist.wxml'] = $gwx45_XC_26( './pages/train/otherlist/otherlist.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/otherlist/otherlist.wxss'] = setCssToHead([],undefined,{path:"./pages/train/otherlist/otherlist.wxss"});
}$gwx45_XC_27=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_27 || [];
function gz$gwx45_XC_27_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'wrap'])
Z([3,'pasg-add-btn'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'IdentityType']],[1,1]],[[7],[3,'ocrFlag']]])
Z([3,'clickScan'])
Z([3,'btn-submit'])
Z([3,'train_addbyocr_btnclick'])
Z([3,'ifont-scan'])
Z([3,'扫描证件添加'])
Z(z[4])
Z([3,'share'])
Z([3,'ifont-invite'])
Z([3,'邀请好友填写'])
Z([3,'book-white add-box'])
Z([[9],[[9],[[8],'passengerInfoBoxData',[[7],[3,'passengerInfoBoxData']]],[[8],'mobileTipsShow',[[7],[3,'mobileTipsShow']]]],[[8],'isNewValidHKMacao',[[7],[3,'isNewValidHKMacao']]]])
Z([3,'passengerInfoBox-passenger'])
Z([3,'btns'])
Z([3,'submit'])
Z([3,'btn-blue'])
Z([3,'btn-primary_hover'])
Z([3,'确定'])
Z([3,'book-white child-tips'])
Z([[2,'!'],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'isChild']]])
Z([3,'tit'])
Z([3,'儿童票购票说明'])
Z([[7],[3,'isShowOldrule']])
Z([3,'img'])
Z([3,'widthFix'])
Z([3,'https://images3.c-ctrip.com/train/2023-3/app-maipiao/4.20/zhonglaotielu/etongpiao_zhonglao3.png'])
Z([[2,'!'],[[7],[3,'isShowOldrule']]])
Z(z[25])
Z(z[26])
Z([3,'https://images3.c-ctrip.com/train/2022/app/8.59/zhuliucheng/ertongpiao_guizegenggai/rule_new1.png'])
Z(z[28])
Z(z[25])
Z(z[26])
Z([3,'https://images3.c-ctrip.com/train/2022/app/8.59/zhuliucheng/ertongpiao_guizegenggai/rule_new2.png'])
Z(z[28])
Z(z[25])
Z(z[26])
Z([3,'https://images3.c-ctrip.com/train/2022/app/8.59/zhuliucheng/ertongpiao_guizegenggai/rule_new3.png'])
Z([3,'pasg-tips'])
Z([[2,'!=='],[[6],[[7],[3,'passengerInfoBoxData']],[3,'cardTypeText']],[1,'护照']])
Z(z[22])
Z([3,'温馨提示：'])
Z([3,'item'])
Z([3,'台籍乘客请使用台胞证，目前车站不支持台湾护照取票。'])
Z(z[44])
Z([3,'护照上如有中文名，请输入中文名，否则影响取票。'])
Z(z[44])
Z([3,'请在人工窗口凭'])
Z([3,'torage'])
Z([3,'护照'])
Z([3,'取票'])
Z([[2,'&&'],[[2,'=='],[[6],[[6],[[7],[3,'passengerInfoBoxData']],[3,'addPassenger']],[3,'PassengerType']],[1,3]],[[6],[[7],[3,'stuTips']],[3,'length']]])
Z(z[40])
Z(z[22])
Z([3,'学生票购票说明'])
Z([[7],[3,'stuTips']])
Z(z[44])
Z([a,[[7],[3,'item']]])
Z(z[40])
Z(z[22])
Z([3,'请您在提交订单前仔细阅读以下内容：'])
Z(z[44])
Z([3,'根据铁路12306等铁路客运机构实名制购票要求，购买火车票需提供乘客的证件信息和手机号，并需在服务中出具对应证件信息用于验证，请确保录入信息真实有效。携程将采取措施保护您录入的证件信息和手机号，且仅授权提供给【服务方、铁路12306、铁路代售点】等用于为您提供服务。'])
Z([3,'hideNameTips'])
Z([a,[3,'pop-full '],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'showType']],[1,'name']],[[2,'=='],[[7],[3,'showType']],[[7],[3,'child']]]],[[2,'=='],[[7],[3,'showType']],[1,'stu']]],[1,'active'],[1,'']]])
Z([[2,'=='],[[7],[3,'showType']],[1,'name']])
Z([3,'txt tblue'])
Z([3,'网络购票需验证乘客身份信息'])
Z([3,'txt'])
Z([3,'请正确填写，乘客身份证件和姓名都通过验证才可以成功出票。'])
Z(z[68])
Z([3,'乘客姓名填写说明：'])
Z(z[70])
Z([3,'1、使用身份证、回乡证、台胞证预订火车票请优先使用中文姓名。'])
Z(z[70])
Z([3,'2、如名字中包含生僻字可直接输入拼音代替。例如：“王鬳”可输入为“王yan”。'])
Z(z[70])
Z([3,'3、姓名中有”.”或”?”时，请仔细辩析身份证原件上的”.”或”?”，准确输入。'])
Z(z[70])
Z([3,'4、台籍乘客请使用台胞证（台湾居民来往大陆通行证）'])
Z(z[68])
Z([3,'身份未通过核验购票失败怎么办？'])
Z(z[70])
Z([3,'如身份信息验证未通过造成出票失败，请您持有效证件原件，去火车站或代售点核验购票。    在车站或代售点核验通过后，下次就可以在网络买票了。'])
Z([[2,'=='],[[7],[3,'showType']],[1,'child']])
Z(z[68])
Z([3,'1.儿童不能单独乘车。'])
Z(z[70])
Z([3,'为确保儿童出行安全，儿童需有成人同行。'])
Z(z[68])
Z([3,'2.身高在1.2米~1.5米的儿童可购买儿童票。'])
Z(z[70])
Z([3,'使用同行成人的证件购票，取票时请用成人证件在自助取票机或取票窗口取票。'])
Z(z[68])
Z([3,'3.身高超过1.5米的儿童，需购买成人票。'])
Z(z[70])
Z([3,'使用该儿童本人的证件购票。'])
Z(z[68])
Z([3,'4.身高1.2米以下的儿童无需购票'])
Z(z[70])
Z([3,'每位成年旅客可以免费携带一名身高1.2米以下的儿童；携带多名1.2米以下儿童时，其他儿童需购买儿童票。'])
Z(z[68])
Z([3,'5.价格问题'])
Z(z[70])
Z([3,'由于儿童票价格不定，先按照成人票价收取费用，之后会根据实际出票价格退换差价。'])
Z(z[68])
Z([3,'6.卧铺床位问题'])
Z(z[70])
Z([3,'卧铺儿童票与同行成人各有床位，需要与儿童共用床位的，请至车站买票。'])
Z(z[68])
Z([3,'7.如何取票'])
Z(z[70])
Z([3,'儿童使用同行成人的证件购票，取票时请用成人证件在自助取票机或取票窗口取票。'])
Z(z[70])
Z(z[114])
Z(z[70])
Z([3,'bold'])
Z([3,'注意：'])
Z([3,'请根据儿童实际身高来购票，如在进站时由于儿童身高超过标准而无法进站，我司不承担任何责任。'])
Z([[2,'=='],[[7],[3,'showType']],[1,'stu']])
Z(z[70])
Z([3,'1、学生票乘车时间限为每年的暑假6月1日至9月30日、寒假12月1日至3月31日。其他时间需购买成人票。'])
Z(z[70])
Z([3,'2、学生票仅支持购买硬座、硬卧、二等座、无座等座席。其他座席需购买成人票。'])
Z(z[70])
Z([3,'3、每年乘车次数限于四次单程。当年未使用的次数，不能留至下年使用。'])
Z(z[70])
Z([3,'4、列车出发站和到达站需在优惠乘车区间之内，且优惠乘车区间限于家庭至院校（实习地点）之间。若不在优惠区间内，则无法取票。'])
Z(z[70])
Z([3,'5、学生票先收取成人票价，出票后根据票价金额退还差价。差价1-3个工作日原路退回。'])
Z([3,'hidePop'])
Z([a,[3,'backmask '],[[2,'?:'],[[2,'||'],[[2,'=='],[[7],[3,'showType']],[1,'addChild']],[[2,'=='],[[7],[3,'showType']],[1,'chooseAdultForChild']]],[1,'active'],[1,'']]])
Z([a,[3,'pop-botm '],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'addChild']],[1,'active'],[1,'']]])
Z([3,'pop-botm-hd'])
Z([3,'tit tleft'])
Z([3,'没有儿童证件？'])
Z(z[132])
Z([3,'btn-closed'])
Z([3,'pop-botm-bd pop-child-info'])
Z(z[22])
Z([3,'儿童可通过如下方法使用同行人证件购票，免填儿童证件：'])
Z(z[70])
Z([3,'在'])
Z(z[50])
Z([3,'订单填写页-添加儿童(用成人证件)'])
Z([3,'，添加儿童'])
Z(z[70])
Z([3,'点击下方按钮，一键添加儿童'])
Z(z[25])
Z(z[26])
Z([3,'https://pic.c-ctrip.com/train/wechat/child-tips-img2.png'])
Z([3,'botm-pay'])
Z([3,'addChilHandle'])
Z(z[17])
Z([3,'一键添加儿童'])
Z([a,z[134][1],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'chooseAdultForChild']],[1,'active'],[1,'']]])
Z(z[135])
Z(z[136])
Z([3,'请选择成人证件为随行儿童购票'])
Z(z[132])
Z(z[139])
Z([3,'pop-botm-bd pop-child-select'])
Z([3,'child-pasg'])
Z([[7],[3,'adults']])
Z([3,'selectAdultForChild'])
Z([a,[3,'item '],[[2,'?:'],[[2,'=='],[[7],[3,'index']],[[7],[3,'curAdultIndex']]],[1,'cur'],[1,'']]])
Z([[7],[3,'index']])
Z([3,'name'])
Z([a,[[6],[[7],[3,'item']],[3,'pasName']]])
Z([3,'cert'])
Z([a,[3,'尾号'],[[6],[[7],[3,'item']],[3,'tailNumber']]])
Z([3,'ifont-filtercheck'])
Z([3,'child-tips'])
Z(z[44])
Z([3,'＞1.5m 成人票，全价'])
Z(z[44])
Z([3,'1.2m-1.5m 儿童票，成人票半价'])
Z(z[44])
Z([3,'＜1.2m 不需要购票，免费'])
Z([a,z[133][1],[[2,'?:'],[[2,'||'],[[2,'||'],[[2,'=='],[[7],[3,'showType']],[1,'shareSuccess']],[[2,'=='],[[7],[3,'showType']],[1,'showChildDialog']]],[[2,'=='],[[7],[3,'showType']],[1,'childAgeAlert']]],[1,'active'],[1,'']]])
Z([a,[3,'pop-mid pop-model '],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'shareSuccess']],[1,'active'],[1,'']]])
Z([3,'icon-suc'])
Z(z[22])
Z([3,'分享成功'])
Z(z[70])
Z([3,'好友加入行程后，在乘客列表页下拉刷新，就可以看到TA啦'])
Z(z[132])
Z(z[4])
Z([3,'知道了'])
Z([a,z[182][1],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'showChildDialog']],[1,'active'],[1,'']]])
Z([3,'title'])
Z([a,[[6],[[7],[3,'childAlertInfo']],[3,'Title']]])
Z(z[70])
Z([a,[[6],[[7],[3,'childAlertInfo']],[3,'Content']]])
Z([3,'pop-botm-btn'])
Z([[6],[[7],[3,'childAlertInfo']],[3,'ButtonList']])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ActionType']],[1,2]])
Z(z[132])
Z([3,'btn-cancel'])
Z([3,'normal'])
Z([a,[[6],[[7],[3,'item']],[3,'ButtonName']]])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'ActionType']],[1,1]])
Z([3,'addChildPassenger'])
Z([3,'btn-confirm'])
Z([3,'default'])
Z(z[16])
Z([a,z[202][1]])
Z([a,z[182][1],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'childAgeAlert']],[1,'active'],[1,'']]])
Z(z[192])
Z([3,'温馨提示'])
Z(z[70])
Z([3,'当前证件持有儿童已满14岁，不可购买儿童票，请切换为成人票购买'])
Z(z[196])
Z(z[132])
Z(z[205])
Z(z[206])
Z(z[16])
Z(z[19])
Z([a,z[182][1],[[2,'?:'],[[2,'=='],[[7],[3,'showType']],[1,'adultAgeAlert']],[1,'active'],[1,'']]])
Z(z[192])
Z(z[211])
Z(z[70])
Z([3,'当前乘客未满14周岁，需购买儿童票，请修改乘客类型为儿童票'])
Z(z[196])
Z(z[132])
Z(z[205])
Z(z[206])
Z(z[16])
Z(z[19])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_27_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_27=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_27=true;
var x=['./pages/train/passenger/passenger.wxml','../common/components/passengerInfoBox/passengerInfoBox.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_27_1()
var oZU=e_[x[0]].i
_ai(oZU,x[1],e_,x[0],1,1)
var f1U=_n('view')
_rz(z,f1U,'class',0,e,s,gg)
var h3U=_n('view')
_rz(z,h3U,'class',1,e,s,gg)
var o4U=_v()
_(h3U,o4U)
if(_oz(z,2,e,s,gg)){o4U.wxVkey=1
var c5U=_mz(z,'button',['bindtap',3,'class',1,'data-ubt-key',2],[],e,s,gg)
var o6U=_n('text')
_rz(z,o6U,'class',6,e,s,gg)
_(c5U,o6U)
var l7U=_oz(z,7,e,s,gg)
_(c5U,l7U)
_(o4U,c5U)
}
var a8U=_mz(z,'button',['class',8,'openType',1],[],e,s,gg)
var t9U=_n('text')
_rz(z,t9U,'class',10,e,s,gg)
_(a8U,t9U)
var e0U=_oz(z,11,e,s,gg)
_(a8U,e0U)
_(h3U,a8U)
o4U.wxXCkey=1
_(f1U,h3U)
var bAV=_n('view')
_rz(z,bAV,'class',12,e,s,gg)
var oBV=_v()
_(bAV,oBV)
var xCV=_oz(z,14,e,s,gg)
var oDV=_gd(x[0],xCV,e_,d_)
if(oDV){
var fEV=_1z(z,13,e,s,gg) || {}
var cur_globalf=gg.f
oBV.wxXCkey=3
oDV(fEV,fEV,oBV,gg)
gg.f=cur_globalf
}
else _w(xCV,x[0],9,22)
var cFV=_n('view')
_rz(z,cFV,'class',15,e,s,gg)
var hGV=_mz(z,'button',['bindtap',16,'class',1,'hoverClass',2],[],e,s,gg)
var oHV=_oz(z,19,e,s,gg)
_(hGV,oHV)
_(cFV,hGV)
_(bAV,cFV)
_(f1U,bAV)
var cIV=_mz(z,'view',['class',20,'hidden',1],[],e,s,gg)
var eNV=_n('view')
_rz(z,eNV,'class',22,e,s,gg)
var bOV=_oz(z,23,e,s,gg)
_(eNV,bOV)
_(cIV,eNV)
var oJV=_v()
_(cIV,oJV)
if(_oz(z,24,e,s,gg)){oJV.wxVkey=1
var oPV=_mz(z,'image',['class',25,'mode',1,'src',2],[],e,s,gg)
_(oJV,oPV)
}
var lKV=_v()
_(cIV,lKV)
if(_oz(z,28,e,s,gg)){lKV.wxVkey=1
var xQV=_mz(z,'image',['class',29,'mode',1,'src',2],[],e,s,gg)
_(lKV,xQV)
}
var aLV=_v()
_(cIV,aLV)
if(_oz(z,32,e,s,gg)){aLV.wxVkey=1
var oRV=_mz(z,'image',['class',33,'mode',1,'src',2],[],e,s,gg)
_(aLV,oRV)
}
var tMV=_v()
_(cIV,tMV)
if(_oz(z,36,e,s,gg)){tMV.wxVkey=1
var fSV=_mz(z,'image',['class',37,'mode',1,'src',2],[],e,s,gg)
_(tMV,fSV)
}
oJV.wxXCkey=1
lKV.wxXCkey=1
aLV.wxXCkey=1
tMV.wxXCkey=1
_(f1U,cIV)
var cTV=_mz(z,'view',['class',40,'hidden',1],[],e,s,gg)
var hUV=_n('view')
_rz(z,hUV,'class',42,e,s,gg)
var oVV=_oz(z,43,e,s,gg)
_(hUV,oVV)
_(cTV,hUV)
var cWV=_n('view')
_rz(z,cWV,'class',44,e,s,gg)
var oXV=_oz(z,45,e,s,gg)
_(cWV,oXV)
_(cTV,cWV)
var lYV=_n('view')
_rz(z,lYV,'class',46,e,s,gg)
var aZV=_oz(z,47,e,s,gg)
_(lYV,aZV)
_(cTV,lYV)
var t1V=_n('view')
_rz(z,t1V,'class',48,e,s,gg)
var e2V=_oz(z,49,e,s,gg)
_(t1V,e2V)
var b3V=_n('text')
_rz(z,b3V,'class',50,e,s,gg)
var o4V=_oz(z,51,e,s,gg)
_(b3V,o4V)
_(t1V,b3V)
var x5V=_oz(z,52,e,s,gg)
_(t1V,x5V)
_(cTV,t1V)
_(f1U,cTV)
var c2U=_v()
_(f1U,c2U)
if(_oz(z,53,e,s,gg)){c2U.wxVkey=1
var o6V=_n('view')
_rz(z,o6V,'class',54,e,s,gg)
var f7V=_n('view')
_rz(z,f7V,'class',55,e,s,gg)
var c8V=_oz(z,56,e,s,gg)
_(f7V,c8V)
_(o6V,f7V)
var h9V=_v()
_(o6V,h9V)
var o0V=function(oBW,cAW,lCW,gg){
var tEW=_n('view')
_rz(z,tEW,'class',58,oBW,cAW,gg)
var eFW=_oz(z,59,oBW,cAW,gg)
_(tEW,eFW)
_(lCW,tEW)
return lCW
}
h9V.wxXCkey=2
_2z(z,57,o0V,e,s,gg,h9V,'item','index','')
_(c2U,o6V)
}
var bGW=_n('view')
_rz(z,bGW,'class',60,e,s,gg)
var oHW=_n('view')
_rz(z,oHW,'class',61,e,s,gg)
var xIW=_oz(z,62,e,s,gg)
_(oHW,xIW)
_(bGW,oHW)
var oJW=_n('view')
_rz(z,oJW,'class',63,e,s,gg)
var fKW=_oz(z,64,e,s,gg)
_(oJW,fKW)
_(bGW,oJW)
_(f1U,bGW)
c2U.wxXCkey=1
_(r,f1U)
var cLW=_mz(z,'view',['bindtap',65,'class',1],[],e,s,gg)
var hMW=_v()
_(cLW,hMW)
if(_oz(z,67,e,s,gg)){hMW.wxVkey=1
var oPW=_n('view')
_rz(z,oPW,'class',68,e,s,gg)
var lQW=_oz(z,69,e,s,gg)
_(oPW,lQW)
_(hMW,oPW)
var aRW=_n('view')
_rz(z,aRW,'class',70,e,s,gg)
var tSW=_oz(z,71,e,s,gg)
_(aRW,tSW)
_(hMW,aRW)
var eTW=_n('view')
_rz(z,eTW,'class',72,e,s,gg)
var bUW=_oz(z,73,e,s,gg)
_(eTW,bUW)
_(hMW,eTW)
var oVW=_n('view')
_rz(z,oVW,'class',74,e,s,gg)
var xWW=_oz(z,75,e,s,gg)
_(oVW,xWW)
_(hMW,oVW)
var oXW=_n('view')
_rz(z,oXW,'class',76,e,s,gg)
var fYW=_oz(z,77,e,s,gg)
_(oXW,fYW)
_(hMW,oXW)
var cZW=_n('view')
_rz(z,cZW,'class',78,e,s,gg)
var h1W=_oz(z,79,e,s,gg)
_(cZW,h1W)
_(hMW,cZW)
var o2W=_n('view')
_rz(z,o2W,'class',80,e,s,gg)
var c3W=_oz(z,81,e,s,gg)
_(o2W,c3W)
_(hMW,o2W)
var o4W=_n('view')
_rz(z,o4W,'class',82,e,s,gg)
var l5W=_oz(z,83,e,s,gg)
_(o4W,l5W)
_(hMW,o4W)
var a6W=_n('view')
_rz(z,a6W,'class',84,e,s,gg)
var t7W=_oz(z,85,e,s,gg)
_(a6W,t7W)
_(hMW,a6W)
}
var oNW=_v()
_(cLW,oNW)
if(_oz(z,86,e,s,gg)){oNW.wxVkey=1
var e8W=_n('view')
_rz(z,e8W,'class',87,e,s,gg)
var b9W=_oz(z,88,e,s,gg)
_(e8W,b9W)
_(oNW,e8W)
var o0W=_n('view')
_rz(z,o0W,'class',89,e,s,gg)
var xAX=_oz(z,90,e,s,gg)
_(o0W,xAX)
_(oNW,o0W)
var oBX=_n('view')
_rz(z,oBX,'class',91,e,s,gg)
var fCX=_oz(z,92,e,s,gg)
_(oBX,fCX)
_(oNW,oBX)
var cDX=_n('view')
_rz(z,cDX,'class',93,e,s,gg)
var hEX=_oz(z,94,e,s,gg)
_(cDX,hEX)
_(oNW,cDX)
var oFX=_n('view')
_rz(z,oFX,'class',95,e,s,gg)
var cGX=_oz(z,96,e,s,gg)
_(oFX,cGX)
_(oNW,oFX)
var oHX=_n('view')
_rz(z,oHX,'class',97,e,s,gg)
var lIX=_oz(z,98,e,s,gg)
_(oHX,lIX)
_(oNW,oHX)
var aJX=_n('view')
_rz(z,aJX,'class',99,e,s,gg)
var tKX=_oz(z,100,e,s,gg)
_(aJX,tKX)
_(oNW,aJX)
var eLX=_n('view')
_rz(z,eLX,'class',101,e,s,gg)
var bMX=_oz(z,102,e,s,gg)
_(eLX,bMX)
_(oNW,eLX)
var oNX=_n('view')
_rz(z,oNX,'class',103,e,s,gg)
var xOX=_oz(z,104,e,s,gg)
_(oNX,xOX)
_(oNW,oNX)
var oPX=_n('view')
_rz(z,oPX,'class',105,e,s,gg)
var fQX=_oz(z,106,e,s,gg)
_(oPX,fQX)
_(oNW,oPX)
var cRX=_n('view')
_rz(z,cRX,'class',107,e,s,gg)
var hSX=_oz(z,108,e,s,gg)
_(cRX,hSX)
_(oNW,cRX)
var oTX=_n('view')
_rz(z,oTX,'class',109,e,s,gg)
var cUX=_oz(z,110,e,s,gg)
_(oTX,cUX)
_(oNW,oTX)
var oVX=_n('view')
_rz(z,oVX,'class',111,e,s,gg)
var lWX=_oz(z,112,e,s,gg)
_(oVX,lWX)
_(oNW,oVX)
var aXX=_n('view')
_rz(z,aXX,'class',113,e,s,gg)
var tYX=_oz(z,114,e,s,gg)
_(aXX,tYX)
_(oNW,aXX)
var eZX=_n('view')
_rz(z,eZX,'class',115,e,s,gg)
var b1X=_oz(z,116,e,s,gg)
_(eZX,b1X)
_(oNW,eZX)
var o2X=_n('view')
_rz(z,o2X,'class',117,e,s,gg)
var x3X=_n('text')
_rz(z,x3X,'class',118,e,s,gg)
var o4X=_oz(z,119,e,s,gg)
_(x3X,o4X)
_(o2X,x3X)
var f5X=_oz(z,120,e,s,gg)
_(o2X,f5X)
_(oNW,o2X)
}
var cOW=_v()
_(cLW,cOW)
if(_oz(z,121,e,s,gg)){cOW.wxVkey=1
var c6X=_n('view')
_rz(z,c6X,'class',122,e,s,gg)
var h7X=_oz(z,123,e,s,gg)
_(c6X,h7X)
_(cOW,c6X)
var o8X=_n('view')
_rz(z,o8X,'class',124,e,s,gg)
var c9X=_oz(z,125,e,s,gg)
_(o8X,c9X)
_(cOW,o8X)
var o0X=_n('view')
_rz(z,o0X,'class',126,e,s,gg)
var lAY=_oz(z,127,e,s,gg)
_(o0X,lAY)
_(cOW,o0X)
var aBY=_n('view')
_rz(z,aBY,'class',128,e,s,gg)
var tCY=_oz(z,129,e,s,gg)
_(aBY,tCY)
_(cOW,aBY)
var eDY=_n('view')
_rz(z,eDY,'class',130,e,s,gg)
var bEY=_oz(z,131,e,s,gg)
_(eDY,bEY)
_(cOW,eDY)
}
hMW.wxXCkey=1
oNW.wxXCkey=1
cOW.wxXCkey=1
_(r,cLW)
var oFY=_mz(z,'view',['bindtap',132,'class',1],[],e,s,gg)
_(r,oFY)
var xGY=_n('view')
_rz(z,xGY,'class',134,e,s,gg)
var oHY=_n('view')
_rz(z,oHY,'class',135,e,s,gg)
var fIY=_n('view')
_rz(z,fIY,'class',136,e,s,gg)
var cJY=_oz(z,137,e,s,gg)
_(fIY,cJY)
_(oHY,fIY)
var hKY=_mz(z,'view',['bindtap',138,'class',1],[],e,s,gg)
_(oHY,hKY)
_(xGY,oHY)
var oLY=_n('view')
_rz(z,oLY,'class',140,e,s,gg)
var cMY=_n('view')
_rz(z,cMY,'class',141,e,s,gg)
var oNY=_oz(z,142,e,s,gg)
_(cMY,oNY)
_(oLY,cMY)
var lOY=_n('view')
_rz(z,lOY,'class',143,e,s,gg)
var aPY=_oz(z,144,e,s,gg)
_(lOY,aPY)
var tQY=_n('text')
_rz(z,tQY,'class',145,e,s,gg)
var eRY=_oz(z,146,e,s,gg)
_(tQY,eRY)
_(lOY,tQY)
var bSY=_oz(z,147,e,s,gg)
_(lOY,bSY)
_(oLY,lOY)
var oTY=_n('view')
_rz(z,oTY,'class',148,e,s,gg)
var xUY=_oz(z,149,e,s,gg)
_(oTY,xUY)
_(oLY,oTY)
var oVY=_mz(z,'image',['class',150,'mode',1,'src',2],[],e,s,gg)
_(oLY,oVY)
var fWY=_n('view')
_rz(z,fWY,'class',153,e,s,gg)
var cXY=_mz(z,'button',['bindtap',154,'class',1],[],e,s,gg)
var hYY=_oz(z,156,e,s,gg)
_(cXY,hYY)
_(fWY,cXY)
_(oLY,fWY)
_(xGY,oLY)
_(r,xGY)
var oZY=_n('view')
_rz(z,oZY,'class',157,e,s,gg)
var c1Y=_n('view')
_rz(z,c1Y,'class',158,e,s,gg)
var o2Y=_n('view')
_rz(z,o2Y,'class',159,e,s,gg)
var l3Y=_oz(z,160,e,s,gg)
_(o2Y,l3Y)
_(c1Y,o2Y)
var a4Y=_mz(z,'view',['bindtap',161,'class',1],[],e,s,gg)
_(c1Y,a4Y)
_(oZY,c1Y)
var t5Y=_n('view')
_rz(z,t5Y,'class',163,e,s,gg)
var e6Y=_n('view')
_rz(z,e6Y,'class',164,e,s,gg)
var b7Y=_v()
_(e6Y,b7Y)
var o8Y=function(o0Y,x9Y,fAZ,gg){
var hCZ=_mz(z,'view',['bindtap',166,'class',1,'data-index',2],[],o0Y,x9Y,gg)
var oDZ=_n('view')
_rz(z,oDZ,'class',169,o0Y,x9Y,gg)
var cEZ=_oz(z,170,o0Y,x9Y,gg)
_(oDZ,cEZ)
_(hCZ,oDZ)
var oFZ=_n('view')
_rz(z,oFZ,'class',171,o0Y,x9Y,gg)
var lGZ=_oz(z,172,o0Y,x9Y,gg)
_(oFZ,lGZ)
_(hCZ,oFZ)
var aHZ=_n('text')
_rz(z,aHZ,'class',173,o0Y,x9Y,gg)
_(hCZ,aHZ)
_(fAZ,hCZ)
return fAZ
}
b7Y.wxXCkey=2
_2z(z,165,o8Y,e,s,gg,b7Y,'item','index','')
_(t5Y,e6Y)
var tIZ=_n('view')
_rz(z,tIZ,'class',174,e,s,gg)
var eJZ=_n('view')
_rz(z,eJZ,'class',175,e,s,gg)
var bKZ=_oz(z,176,e,s,gg)
_(eJZ,bKZ)
_(tIZ,eJZ)
var oLZ=_n('view')
_rz(z,oLZ,'class',177,e,s,gg)
var xMZ=_oz(z,178,e,s,gg)
_(oLZ,xMZ)
_(tIZ,oLZ)
var oNZ=_n('view')
_rz(z,oNZ,'class',179,e,s,gg)
var fOZ=_oz(z,180,e,s,gg)
_(oNZ,fOZ)
_(tIZ,oNZ)
_(t5Y,tIZ)
_(oZY,t5Y)
_(r,oZY)
var cPZ=_n('view')
_rz(z,cPZ,'class',181,e,s,gg)
_(r,cPZ)
var hQZ=_n('view')
_rz(z,hQZ,'class',182,e,s,gg)
var oRZ=_n('icon')
_rz(z,oRZ,'class',183,e,s,gg)
_(hQZ,oRZ)
var cSZ=_n('view')
_rz(z,cSZ,'class',184,e,s,gg)
var oTZ=_oz(z,185,e,s,gg)
_(cSZ,oTZ)
_(hQZ,cSZ)
var lUZ=_n('view')
_rz(z,lUZ,'class',186,e,s,gg)
var aVZ=_oz(z,187,e,s,gg)
_(lUZ,aVZ)
_(hQZ,lUZ)
var tWZ=_mz(z,'button',['bindtap',188,'class',1],[],e,s,gg)
var eXZ=_oz(z,190,e,s,gg)
_(tWZ,eXZ)
_(hQZ,tWZ)
_(r,hQZ)
var bYZ=_n('view')
_rz(z,bYZ,'class',191,e,s,gg)
var oZZ=_n('view')
_rz(z,oZZ,'class',192,e,s,gg)
var x1Z=_oz(z,193,e,s,gg)
_(oZZ,x1Z)
_(bYZ,oZZ)
var o2Z=_n('view')
_rz(z,o2Z,'class',194,e,s,gg)
var f3Z=_oz(z,195,e,s,gg)
_(o2Z,f3Z)
_(bYZ,o2Z)
var c4Z=_n('view')
_rz(z,c4Z,'class',196,e,s,gg)
var h5Z=_v()
_(c4Z,h5Z)
var o6Z=function(o8Z,c7Z,l9Z,gg){
var tA1=_v()
_(l9Z,tA1)
if(_oz(z,198,o8Z,c7Z,gg)){tA1.wxVkey=1
var bC1=_mz(z,'button',['bindtap',199,'class',1,'data-package-type',2],[],o8Z,c7Z,gg)
var oD1=_oz(z,202,o8Z,c7Z,gg)
_(bC1,oD1)
_(tA1,bC1)
}
var eB1=_v()
_(l9Z,eB1)
if(_oz(z,203,o8Z,c7Z,gg)){eB1.wxVkey=1
var xE1=_mz(z,'button',['bindtap',204,'class',1,'data-intercept-type',2,'formType',3],[],o8Z,c7Z,gg)
var oF1=_oz(z,208,o8Z,c7Z,gg)
_(xE1,oF1)
_(eB1,xE1)
}
tA1.wxXCkey=1
eB1.wxXCkey=1
return l9Z
}
h5Z.wxXCkey=2
_2z(z,197,o6Z,e,s,gg,h5Z,'item','index','')
_(bYZ,c4Z)
_(r,bYZ)
var fG1=_n('view')
_rz(z,fG1,'class',209,e,s,gg)
var cH1=_n('view')
_rz(z,cH1,'class',210,e,s,gg)
var hI1=_oz(z,211,e,s,gg)
_(cH1,hI1)
_(fG1,cH1)
var oJ1=_n('view')
_rz(z,oJ1,'class',212,e,s,gg)
var cK1=_oz(z,213,e,s,gg)
_(oJ1,cK1)
_(fG1,oJ1)
var oL1=_n('view')
_rz(z,oL1,'class',214,e,s,gg)
var lM1=_mz(z,'button',['bindtap',215,'class',1,'data-intercept-type',2,'formType',3],[],e,s,gg)
var aN1=_oz(z,219,e,s,gg)
_(lM1,aN1)
_(oL1,lM1)
_(fG1,oL1)
_(r,fG1)
var tO1=_n('view')
_rz(z,tO1,'class',220,e,s,gg)
var eP1=_n('view')
_rz(z,eP1,'class',221,e,s,gg)
var bQ1=_oz(z,222,e,s,gg)
_(eP1,bQ1)
_(tO1,eP1)
var oR1=_n('view')
_rz(z,oR1,'class',223,e,s,gg)
var xS1=_oz(z,224,e,s,gg)
_(oR1,xS1)
_(tO1,oR1)
var oT1=_n('view')
_rz(z,oT1,'class',225,e,s,gg)
var fU1=_mz(z,'button',['bindtap',226,'class',1,'data-intercept-type',2,'formType',3],[],e,s,gg)
var cV1=_oz(z,230,e,s,gg)
_(fU1,cV1)
_(oT1,fU1)
_(tO1,oT1)
_(r,tO1)
var hW1=_mz(z,'view',['bindanimationend',231,'class',1],[],e,s,gg)
_(r,hW1)
oZU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_27";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_27();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/passenger/passenger.wxml'] = [$gwx45_XC_27, './pages/train/passenger/passenger.wxml'];else __wxAppCode__['pages/train/passenger/passenger.wxml'] = $gwx45_XC_27( './pages/train/passenger/passenger.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/passenger/passenger.wxss'] = setCssToHead([[2,"./pages/train/common/iconfont.wxss"],[2,"./pages/train/common/pop-box.wxss"],".",[1],"add-phone .",[1],"label{font-size:",[0,32],";width:",[0,180],"}\n.",[1],"add-phone .",[1],"ifont-triangle{color:#ccc;font-size:",[0,16],";margin:-2px 0 0 ",[0,8],"}\n.",[1],"add-phone .",[1],"ifont-clean{color:#ddd;font-size:",[0,28],";margin-top:2px}\n.",[1],"add-phone .",[1],"area-code{color:#999;font-size:",[0,28],";line-height:",[0,96],";margin-right:",[0,16],";padding-right:",[0,16],";position:relative}\n.",[1],"add-phone .",[1],"area-code::after{background:#eee;content:\x22\x22;height:",[0,32],";position:absolute;right:0;top:50%;transform:translateY(-50%);width:1px}\n.",[1],"add-box .",[1],"switchbox{width:",[0,92],"}\n.",[1],"add-box .",[1],"wx-switch-input{background:#ebecf0!important;border:#ebecf0!important;border-radius:",[0,56],"!important;height:",[0,56],";width:",[0,92],"}\n.",[1],"add-box .",[1],"wx-switch-input::before{background:#ebecf0!important;border:#ebecf0!important;height:",[0,56],";width:",[0,92],"}\n.",[1],"add-box .",[1],"wx-switch-input::after{bottom:",[0,4],"!important;box-shadow:none!important;height:",[0,48],";left:",[0,4],";right:auto;top:",[0,4],"!important;width:",[0,48],"}\n.",[1],"add-box .",[1],"wx-switch-input-checked{background:#0086f6!important;border-radius:",[0,56],"!important;height:",[0,56],";width:",[0,92],"}\n.",[1],"add-box .",[1],"wx-switch-input-checked::after{bottom:",[0,4],"!important;left:auto;right:",[0,44],"!important;top:",[0,4],"!important}\nwx-button::after{border:0}\n.",[1],"page{background:#eef1f6;display:flex;flex-direction:column;height:100%;left:0;position:absolute;top:0;width:100%}\n.",[1],"wrap{-webkit-overflow-scrolling:touch;flex:1;overflow-y:auto}\n.",[1],"tgrey{color:#999}\n.",[1],"torage{color:#f70}\n.",[1],"tblue{color:#0086f6}\n.",[1],"fr{float:right}\n.",[1],"book-white{background:#fff;border-radius:10px;margin:0 ",[0,16]," ",[0,16],"}\n.",[1],"book-white.",[1],"mt8{margin-top:",[0,16],"}\n.",[1],"book-tips{background:#fff8f2;border-radius:5px;color:#f70;font-size:",[0,24],";line-height:",[0,36],";padding:",[0,16]," ",[0,20],"}\n.",[1],"book-tips.",[1],"linear{background:-webkit-linear-gradient(left,#fff8f2,#fff)}\n.",[1],"book-tips .",[1],"item{margin-bottom:",[0,8],";padding-left:",[0,22],";position:relative}\n.",[1],"book-tips .",[1],"item:last-child{margin-bottom:0}\n.",[1],"book-tips .",[1],"item::before{background:#ffa04d;border-radius:",[0,6],";content:\x22\x22;height:",[0,6],";left:0;position:absolute;top:",[0,12],";width:",[0,6],"}\n.",[1],"login-12306{align-items:center;display:flex;height:",[0,96],";padding:0 ",[0,24],"}\n.",[1],"login-12306.",[1],"ordinary{height:",[0,124],"}\n.",[1],"login-12306.",[1],"haslogin{height:",[0,104],"}\n.",[1],"login-12306 .",[1],"cont{align-items:center;display:flex;flex:1;margin-left:",[0,20],"}\n.",[1],"login-12306 .",[1],"name{flex:1;font-size:",[0,34],";font-weight:600}\n.",[1],"login-12306 .",[1],"name .",[1],"tit{font-size:",[0,32],"}\n.",[1],"login-12306 .",[1],"name .",[1],"txt{color:#999;font-size:",[0,22],";font-weight:400}\n.",[1],"login-12306 .",[1],"rbox{color:#999;font-size:",[0,26],"}\n.",[1],"login-12306 .",[1],"rbox.",[1],"ordinary{color:#08f;font-size:",[0,28],";line-height:",[0,28],"}\n.",[1],"login-12306 .",[1],"ifont-arr{color:#ccc;font-size:",[0,20],";margin-left:",[0,4],"}\n.",[1],"login-12306 .",[1],"ifont-arr.",[1],"ordinary{color:#08f}\n.",[1],"login-12306 .",[1],"icon12306{background:url(https://images3.c-ctrip.com/train/dulujie/icon-12306@3x.png) no-repeat;background-size:100% 100%;height:",[0,64],";width:",[0,64],"}\n.",[1],"add-pasg{padding:",[0,1]," 0 0}\n.",[1],"add-pasg .",[1],"gray{color:#999}\n.",[1],"add-pasg .",[1],"item{align-items:center;display:flex;height:",[0,88],";margin:0 ",[0,24],";padding:",[0,20]," 0}\n.",[1],"add-pasg .",[1],"item .",[1],"del{height:",[0,88],";margin-left:",[0,4],";width:",[0,56],"}\n.",[1],"add-pasg .",[1],"ifont-del{color:#f63b2e;font-size:",[0,34],";line-height:",[0,88],"}\n.",[1],"add-pasg .",[1],"ifont-edit{color:#ddd;font-size:",[0,30],";line-height:",[0,88],"}\n.",[1],"add-pasg .",[1],"item .",[1],"cont{flex:1;position:relative}\n.",[1],"add-pasg .",[1],"item.",[1],"disabled{color:#ccc}\n.",[1],"add-pasg .",[1],"item .",[1],"cont.",[1],"gaiqian::after{display:none}\n.",[1],"add-pasg .",[1],"item .",[1],"name{font-size:",[0,34],";font-weight:600;line-height:",[0,40],"}\n.",[1],"add-pasg .",[1],"item .",[1],"type{border:",[0,3]," solid #eee;border-radius:2px;color:#999;display:inline-block;font-size:",[0,20],";font-weight:400;line-height:",[0,28],";margin:-2px 0 0 ",[0,12],";padding:0 ",[0,4],";vertical-align:middle}\n.",[1],"add-pasg .",[1],"item .",[1],"cert{color:#999;font-size:",[0,24],";line-height:",[0,26],";margin-top:",[0,8],"}\n.",[1],"add-pasg .",[1],"item .",[1],"cert .",[1],"fr{color:#5678a8;float:right}\n.",[1],"add-pasg .",[1],"item .",[1],"info{color:#5678a8;margin-left:",[0,16],"}\n.",[1],"add-pasg .",[1],"btn-box{display:flex;margin:0 ",[0,32],"}\n.",[1],"add-pasg .",[1],"btn-add{background:#fff;color:#08f;flex:1;font-size:",[0,30],";font-weight:600;height:",[0,100],";line-height:",[0,100],";overflow:inherit;padding:0}\n.",[1],"add-pasg .",[1],"btn-add::before{background:#eee;content:\x22\x22;height:",[0,48],";left:",[0,-10],";margin-top:",[0,-24],";position:absolute;top:50%;width:1px}\n.",[1],"add-pasg .",[1],"btn-add:first-child::before{display:none}\n.",[1],"add-pasg .",[1],"item + .",[1],"btn-box{border-top:1px solid hsla(0,0%,93%,.5);margin-top:",[0,12],"}\n.",[1],"add-pasg .",[1],"item + .",[1],"btn-box .",[1],"btn-add{height:",[0,108],";line-height:",[0,108],"}\n.",[1],"add-pasg .",[1],"btn-add wx-text{font-size:",[0,20],";margin-left:",[0,4],"}\n.",[1],"add-pasg .",[1],"btn-add .",[1],"ifont-add{font-size:",[0,38],";font-weight:400;margin:-2px ",[0,8]," 0 0}\n.",[1],"add-pasg .",[1],"book-tips{margin:",[0,24]," ",[0,24]," ",[0,12],"}\n.",[1],"add-pasg .",[1],"tick{margin-right:",[0,24],"}\n.",[1],"add-box{padding:",[0,8]," 0}\n.",[1],"add-box .",[1],"item{align-items:center;border-bottom:",[0,1]," solid #eee;display:flex;flex-flow:row wrap;margin:0 ",[0,24],";min-height:",[0,110],";position:relative}\n.",[1],"add-box .",[1],"item:last-child{border-bottom:0}\n.",[1],"add-box .",[1],"item .",[1],"ifont-arr{color:#ccc;font-size:",[0,20],";margin-left:",[0,4],"}\n.",[1],"add-box .",[1],"label{font-size:",[0,30],";width:",[0,192],"}\n.",[1],"add-box .",[1],"label.",[1],"strong{font-size:",[0,34],";font-weight:600}\n.",[1],"add-box .",[1],"cont{flex:1;font-size:",[0,30],";line-height:",[0,110],"}\n.",[1],"add-box .",[1],"txt-r{text-align:right}\n.",[1],"add-box .",[1],"txt-l16{margin-left:",[0,16],"}\n.",[1],"add-box .",[1],"warn{background:#fff;color:#ff1313;font-size:",[0,22],";line-height:",[0,48],";margin:-1px ",[0,24]," ",[0,-12],";padding-left:",[0,170],";position:relative;z-index:2}\n.",[1],"add-box .",[1],"warn::before{border-top:",[0,1]," solid #ff1313;content:\x22\x22;left:",[0,170],";position:absolute;right:0;top:0}\n.",[1],"input-txt{font-family:UICTFontTextStyleBody;font-size:",[0,34],";height:",[0,96],";line-height:",[0,96],";min-height:1.4rem;width:100%}\n.",[1],"input-pldr{color:#ccc;font-size:",[0,34],"}\n.",[1],"cleararea{margin-right:",[0,-30],";padding:",[0,22]," ",[0,30]," ",[0,22]," ",[0,40],";position:relative}\n.",[1],"agreement-info{color:#999;font-size:",[0,22],";line-height:",[0,28],";margin:",[0,32]," 0 ",[0,8]," ",[0,40],"}\n.",[1],"agreement-info .",[1],"link{color:#5678a8}\n.",[1],"botm-pay{align-items:center;background:#fff;border-top:",[0,1]," solid hsla(0,0%,93%,.5);box-sizing:border-box;display:flex;padding:8px 16px calc(8px + env(safe-area-inset-bottom));position:relative;z-index:50}\n.",[1],"botm-pay .",[1],"lbox{flex:1;font-size:",[0,26],";margin-right:",[0,32],"}\n.",[1],"botm-pay .",[1],"price,.",[1],"botm-pay .",[1],"strong{color:#f70;font-size:",[0,42],";font-weight:600;margin-left:",[0,8],"}\n.",[1],"botm-pay .",[1],"price::before{content:\x22\\00A5\x22;font-size:",[0,24],"}\n.",[1],"botm-pay .",[1],"arr::after{background:url(https://pic.c-ctrip.com/train/wechat/icon-book.png?v\x3d0627) no-repeat;background-position:",[0,-132]," ",[0,-16],";background-size:",[0,144]," ",[0,54],";content:\x22\x22;display:inline-block;height:",[0,20],";margin:-2px 0 0 8px;transform:rotate(-90deg);vertical-align:middle;width:",[0,12],"}\n.",[1],"botm-pay .",[1],"arr.",[1],"open::after{transform:rotate(90deg)}\n.",[1],"botm-pay .",[1],"btn-submit{background:-webkit-linear-gradient(left,#ffa50a,#f70);border-radius:6px;color:#fff;flex:1;font-size:",[0,34],";font-weight:600;height:",[0,88],";line-height:",[0,88],"}\n.",[1],"botm-pay .",[1],"btn-submit.",[1],"green{background:linear-gradient(-221.15deg,#14f09d,#35bce7)}\n.",[1],"botm-pay .",[1],"btn-blue{background:-webkit-linear-gradient(left,#00a7fa,#0086f6);border-radius:6px;color:#fff;flex:1;font-size:",[0,34],";font-weight:600;height:",[0,88],";line-height:",[0,88],"}\n.",[1],"botm-pay.",[1],"iphone{padding-bottom:",[0,50],"}\n.",[1],"pay-syz wx-button{border-radius:4px;flex:1;height:",[0,88],";margin-right:",[0,32],"}\n.",[1],"pay-syz wx-button:last-child{margin-right:0}\n.",[1],"pay-syz .",[1],"btn-blue,.",[1],"pay-syz .",[1],"btn-gold,.",[1],"pay-syz .",[1],"btn-green,.",[1],"pay-syz .",[1],"btn-orage{color:#fff;font-size:",[0,32],";font-weight:600;line-height:1;padding-left:0;padding-right:0;padding-top:",[0,12],"}\n.",[1],"pay-syz .",[1],"btn-orage{background:-webkit-linear-gradient(left,#ffa50a,#f70)}\n.",[1],"pay-syz .",[1],"btn-blue{background:-webkit-linear-gradient(left,#00a7fa,#0086f6)}\n.",[1],"pay-syz .",[1],"btn-gold{background:linear-gradient(-90deg,#b98851,#e2bc8f)}\n.",[1],"pay-syz .",[1],"btn-green{background:linear-gradient(-221.15deg,#14f09d,#35bce7);position:relative}\n.",[1],"pay-syz .",[1],"btn-green::before{background:url(https://images3.c-ctrip.com/train/2021/xiaochengxu/V8.44/ic_anxin_big@3x.png);background-size:cover;bottom:0;content:\x22\x22;height:",[0,88],";position:absolute;right:0;width:",[0,156],"}\n.",[1],"pay-syz .",[1],"btn-blue wx-text,.",[1],"pay-syz .",[1],"btn-gold wx-text,.",[1],"pay-syz .",[1],"btn-green wx-text,.",[1],"pay-syz .",[1],"btn-orage wx-text{color:hsla(0,0%,100%,.9);display:block;font-size:",[0,22],";font-weight:400;margin-top:",[0,8],"}\n.",[1],"pay-syz .",[1],"btn-blue .",[1],"icon-light,.",[1],"pay-syz .",[1],"btn-gold .",[1],"icon-light,.",[1],"pay-syz .",[1],"btn-green .",[1],"icon-light,.",[1],"pay-syz .",[1],"btn-orage .",[1],"icon-light{background:url(https://pic.c-ctrip.com/train/wechat/light-w.png) no-repeat;background-size:cover;height:",[0,32],";margin:-2px ",[0,10]," 0 0;width:",[0,24],"}\n.",[1],"pay-syz .",[1],"btn-putong{line-height:",[0,88],";padding-top:0}\n.",[1],"pay-detail{border-bottom:1px solid #f2f2f2;bottom:calc(",[0,120]," + env(safe-area-inset-bottom))}\n.",[1],"pay-detail.",[1],"iphoneX{bottom:",[0,154],"}\n.",[1],"pay-detail .",[1],"add-box .",[1],"label{width:",[0,280],"}\n.",[1],"pay-detail .",[1],"add-box .",[1],"dfn{color:#f70;font-size:",[0,24],"}\n.",[1],"pay-detail .",[1],"add-box .",[1],"price{color:#f70;font-size:",[0,32],"}\n.",[1],"ifont-checkbox{color:#ccc;font-size:",[0,36],"}\n.",[1],"ifont-radio{color:#ddd;font-size:",[0,32],"}\n.",[1],"cur .",[1],"ifont-checkbox::before,.",[1],"disabled .",[1],"ifont-checkbox::before,.",[1],"vip .",[1],"ifont-checkbox::before{content:\x22\\e7fa\x22}\n.",[1],"cur .",[1],"ifont-checkbox,.",[1],"cur .",[1],"ifont-radio{color:#0086f6}\n.",[1],"disabled .",[1],"ifont-checkbox,.",[1],"disabled .",[1],"ifont-radio{color:#eee}\n.",[1],"vip .",[1],"ifont-checkbox,.",[1],"vip .",[1],"ifont-radio{color:#e3b168}\n.",[1],"pop-child-select{padding:",[0,16]," ",[0,32]," ",[0,32],"}\n.",[1],"pop-child-select .",[1],"img{margin:",[0,24]," 0 ",[0,60],";width:100%}\n.",[1],"pop-child-select .",[1],"child-tips{background:#f8fafd;border-radius:4px;padding:",[0,32]," ",[0,24],"}\n.",[1],"pop-child-select .",[1],"child-tips .",[1],"item{color:#666;font-size:",[0,26],";margin-bottom:",[0,12],";padding-left:",[0,22],";position:relative}\n.",[1],"pop-child-select .",[1],"child-tips .",[1],"item:last-child{margin-bottom:0}\n.",[1],"pop-child-select .",[1],"child-tips .",[1],"item::before{background:#aaa;border-radius:",[0,6],";content:\x22\x22;height:",[0,6],";left:0;position:absolute;top:",[0,14],";width:",[0,6],"}\n.",[1],"pop-child-select .",[1],"child-pasg{margin-bottom:",[0,16],";overflow:hidden}\n.",[1],"pop-child-select .",[1],"child-pasg .",[1],"item{border:",[0,2]," solid #aabbd3;border-radius:4px;box-sizing:border-box;color:#5678a8;float:left;height:",[0,120],";margin-bottom:",[0,16],";padding:",[0,20]," 0;position:relative;text-align:center;width:",[0,332],"}\n.",[1],"pop-child-select .",[1],"child-pasg .",[1],"item.",[1],"cur{border-color:#0086f6;color:#0086f6}\n.",[1],"pop-child-select .",[1],"child-pasg .",[1],"item:nth-child(even){float:right}\n.",[1],"pop-child-select .",[1],"child-pasg .",[1],"name{font-size:",[0,34],";font-weight:600;line-height:",[0,48],"}\n.",[1],"pop-child-select .",[1],"child-pasg .",[1],"cert{font-size:",[0,24],";line-height:",[0,34],"}\n.",[1],"pop-child-select .",[1],"child-pasg .",[1],"ifont-filtercheck{bottom:",[0,-1],";display:none;font-size:",[0,28],";line-height:",[0,28],";position:absolute;right:0}\n.",[1],"pop-child-select .",[1],"child-pasg .",[1],"item.",[1],"cur .",[1],"ifont-filtercheck{display:block}\n.",[1],"pop-child-info{padding:",[0,12]," ",[0,32]," 0}\n.",[1],"pop-child-info .",[1],"tit{margin-bottom:",[0,16],"}\n.",[1],"pop-child-info .",[1],"tit,.",[1],"pop-child-info .",[1],"txt{color:#666;font-size:",[0,26],";line-height:",[0,34],"}\n.",[1],"pop-child-info .",[1],"txt{margin-bottom:",[0,6],";padding-left:",[0,32],";position:relative}\n.",[1],"pop-child-info .",[1],"txt::before{background:#aaa;border-radius:",[0,6],";content:\x22\x22;height:",[0,6],";left:",[0,10],";position:absolute;top:",[0,14],";width:",[0,6],"}\n.",[1],"pop-child-info .",[1],"img{margin:",[0,50]," 0 ",[0,40],";width:100%}\n.",[1],"pop-child-info .",[1],"botm-pay{margin:0 ",[0,-32],"}\n.",[1],"pop-botm-btn{display:flex;padding:",[0,16]," 0 0}\n.",[1],"pop-botm-btn wx-button{border-radius:6px;flex:1;font-size:",[0,32],";height:",[0,88],";line-height:",[0,88],";margin-right:",[0,32],"}\n.",[1],"pop-botm-btn wx-button:last-child{margin-right:0}\n.",[1],"pop-botm-btn .",[1],"btn-cancel{background:#fff;border:1px solid hsla(0,0%,80%,.5)}\n.",[1],"pop-botm-btn .",[1],"btn-confirm{background:-webkit-linear-gradient(left,#00a7fa,#0076f5);color:#fff}\n.",[1],"pop-botm-btn .",[1],"btn-confirm[disabled]{background:#ddd}\n.",[1],"pop-model{background:url(//pic.c-ctrip.com/train/wechat/pop-top-bg.png) no-repeat #fff;background-size:100% auto;padding:",[0,48]," ",[0,40]," ",[0,40],";text-align:center}\n.",[1],"pop-model .",[1],"icon-suc{background:url(//pic.c-ctrip.com/train/wechat/icon-suc2.png) no-repeat;background-size:cover;display:block;height:",[0,88],";margin:0 auto;width:",[0,104],"}\n.",[1],"pop-model .",[1],"tit{font-size:",[0,36],";font-weight:600;margin-top:",[0,48],"}\n.",[1],"pop-model .",[1],"title{color:#333;font-size:",[0,36],";font-weight:600}\n.",[1],"pop-model .",[1],"txt{color:#666;font-size:",[0,30],";margin:",[0,24]," ",[0,10],"}\n.",[1],"pop-model .",[1],"btn-submit{background:-webkit-linear-gradient(left,#0af,#006fff);border-radius:6px;color:#fff;font-size:",[0,34],";font-weight:600;height:",[0,88],";margin-top:",[0,64],"}\nbody{display:block}\n.",[1],"wrap{padding-top:",[0,16],";position:relative;z-index:2}\n.",[1],"wrap::after{background:-webkit-linear-gradient(top,#0086f6,#eef1f6);content:\x22\x22;height:",[0,470],";left:0;position:absolute;right:0;top:0;z-index:-1}\n.",[1],"pasg-add-btn{display:flex;margin:0 ",[0,16]," ",[0,16],"}\n.",[1],"pasg-add-btn .",[1],"btn-submit{background:#fff;border-radius:10px;color:#08f;flex:1;font-size:",[0,30],";font-weight:600;height:",[0,96],";line-height:",[0,96],";margin-right:",[0,16],"}\n.",[1],"pasg-add-btn .",[1],"btn-submit:last-child{margin-right:0}\n.",[1],"pasg-add-btn .",[1],"ifont-invite,.",[1],"pasg-add-btn .",[1],"ifont-lead,.",[1],"pasg-add-btn .",[1],"ifont-scan{font-weight:400;margin:-2px ",[0,14]," 0}\n.",[1],"pasg-add-btn .",[1],"ifont-lead{font-size:",[0,30],"}\n.",[1],"pasg-add-btn .",[1],"ifont-invite,.",[1],"pasg-add-btn .",[1],"ifont-scan{font-size:",[0,32],"}\n.",[1],"add-box .",[1],"labels-wrap{align-items:center;display:flex;flex-direction:column}\n.",[1],"add-box .",[1],"label.",[1],"tiny{color:#666;font-size:",[0,24],"}\n.",[1],"add-box .",[1],"label{color:#666;line-height:",[0,40],"}\n.",[1],"add-box .",[1],"label .",[1],"ifont-detail{color:#999;font-size:",[0,30],";margin:-2px 0 0 ",[0,8],"}\n.",[1],"add-box .",[1],"label .",[1],"s{font-size:",[0,22],";line-height:",[0,24],"}\n.",[1],"add-box .",[1],"child-txt{color:#0086f6;font-size:",[0,26],";line-height:",[0,96],"}\n.",[1],"add-box .",[1],"item.",[1],"bder{border-bottom:0}\n.",[1],"placeholder-color{color:#ddd}\n.",[1],"btns{padding:",[0,40]," ",[0,24]," ",[0,16],"}\n.",[1],"switch-country{background:-webkit-linear-gradient(-45deg,#ebecf0,#dcdce0);border-radius:",[0,56],";height:",[0,48],";overflow:hidden;padding:2px;position:absolute;right:",[0,0],";top:",[0,20],";width:",[0,96],"}\n.",[1],"switch-country .",[1],"cn,.",[1],"switch-country .",[1],"en{color:#fff;font-size:",[0,24],";font-weight:600;height:",[0,48],";line-height:",[0,48],";text-align:center;width:",[0,48],"}\n.",[1],"switch-country .",[1],"en{float:left}\n.",[1],"switch-country .",[1],"cn{float:right}\n.",[1],"switch-country .",[1],"cn.",[1],"current,.",[1],"switch-country .",[1],"en.",[1],"current{background:#fff;border-radius:",[0,48],";color:#0086f6}\n.",[1],"btn-blue{background:-webkit-linear-gradient(left,#00a7fa,#0086f6);border-radius:6px;color:#fff;font-size:",[0,34],";font-weight:600;height:",[0,88],";line-height:",[0,88],"}\n.",[1],"pasg-tips{color:#666;font-size:",[0,24],";line-height:",[0,34],";margin:",[0,32]," ",[0,40]," ",[0,40]," ",[0,38],"}\n.",[1],"pasg-tips .",[1],"item{color:#999;line-height:",[0,36],";margin-top:",[0,10],";position:relative}\n.",[1],"pasg-tips .",[1],"tit{color:#333;font-size:",[0,24],";font-weight:700;margin-bottom:",[0,16],"}\n.",[1],"child-tips{padding:",[0,32],"}\n.",[1],"child-tips .",[1],"tit{font-size:",[0,34],";font-weight:600;line-height:",[0,36],";margin-bottom:",[0,32],"}\n.",[1],"child-tips .",[1],"img{width:100%}\n.",[1],"child-tips-list{background:#f8fafd;border-radius:4px;margin-top:",[0,60],";padding:",[0,32]," ",[0,12]," ",[0,32]," ",[0,24],"}\n.",[1],"child-tips-list .",[1],"item{color:#666;font-size:",[0,26],";margin-bottom:",[0,12],";padding-left:",[0,22],";position:relative}\n.",[1],"child-tips-list .",[1],"item:last-child{margin-bottom:0}\n.",[1],"child-tips-list .",[1],"item::before{background:#aaa;border-radius:",[0,6],";content:\x22\x22;height:",[0,6],";left:0;position:absolute;top:",[0,14],";width:",[0,6],"}\n.",[1],"pasg-type{display:flex;flex-flow:row wrap;justify-content:space-between}\n.",[1],"pasg-type .",[1],"type{font-size:",[0,30],"}\n.",[1],"pasg-type .",[1],"type.",[1],"cur{color:#0086f6}\n.",[1],"pasg-type .",[1],"type .",[1],"ifont-radio{margin:-2px ",[0,12]," 0 0}\n.",[1],"book-white .",[1],"book-tips{margin:",[0,16]," ",[0,24]," 0}\n.",[1],"book-white .",[1],"tips-phone{margin:0;position:relative}\n.",[1],"book-white .",[1],"tips-phone::before{border:6px dashed transparent;border-bottom:6px solid #fff8f2;content:\x22\x22;height:0;left:",[0,48],";line-height:0px;position:absolute;top:-12px;width:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/passenger/passenger.wxss:1:1)",{path:"./pages/train/passenger/passenger.wxss"});
}$gwx45_XC_28=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_28 || [];
function gz$gwx45_XC_28_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
Z([3,'wx_unlimit_qrcode_wrap'])
Z([3,'widthFix'])
Z([3,'https://images4.c-ctrip.com/img3/marketing/2017/08/wx_marathon/user_photo03.png'])
Z([3,'loading_tips'])
Z([3,'精彩内容加载中'])
Z([3,'ani_dot'])
Z([3,'...'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_28_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_28=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_28=true;
var x=['./pages/train/robshare2/robshare2.wxml'];d_[x[0]]={}
d_[x[0]]["unlimitQRCode"]=function(e,s,r,gg){
var z=gz$gwx45_XC_28_1()
var b=x[0]+':unlimitQRCode'
r.wxVkey=b
gg.f=$gdc(f_["./pages/train/robshare2/robshare2.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',1,e,s,gg)
var xC=_mz(z,'image',['mode',2,'src',1],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',4,e,s,gg)
var fE=_n('text')
var cF=_oz(z,5,e,s,gg)
_(fE,cF)
_(oD,fE)
var hG=_n('text')
_rz(z,hG,'class',6,e,s,gg)
var oH=_oz(z,7,e,s,gg)
_(hG,oH)
_(oD,hG)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_28_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_28";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_28();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/robshare2/robshare2.wxml'] = [$gwx45_XC_28, './pages/train/robshare2/robshare2.wxml'];else __wxAppCode__['pages/train/robshare2/robshare2.wxml'] = $gwx45_XC_28( './pages/train/robshare2/robshare2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/robshare2/robshare2.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/robshare2/robshare2.wxss:1:142)",{path:"./pages/train/robshare2/robshare2.wxss"});
}$gwx45_XC_29=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_29 || [];
function gz$gwx45_XC_29_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([1,true])
Z([3,'cwxAuthFloat'])
Z([3,'share-page'])
Z([a,[3,'background-color: #'],[[7],[3,'bgColor']],[3,';']])
Z([[2,'!'],[[7],[3,'noQrcodeImg']]])
Z([3,'img-box'])
Z([a,z[3][1],z[3][2],[3,'; background: url('],[[7],[3,'img']],[3,');background-size:100% auto;background-repeat: no-repeat']])
Z([3,'btn-box'])
Z([[7],[3,'showLeftBtn']])
Z([3,'noop'])
Z([3,'btn-share'])
Z([a,[3,'train_wx_h5share_share_'],[[7],[3,'ubtKey']]])
Z([3,'share'])
Z([a,[3,'background-color:#'],[[7],[3,'leftBtnBgColor']],[3,';color:#'],[[7],[3,'leftBtnColor']]])
Z([a,[[7],[3,'leftBtnTxt']]])
Z([[7],[3,'showRightBtn']])
Z([[7],[3,'hasRejectAlbum']])
Z([3,'reAuthorize'])
Z(z[9])
Z([3,'btn-save'])
Z([a,[3,'train_wx_h5share_reAuthorize_'],z[11][2]])
Z([3,'openSetting'])
Z([a,z[13][1],[[7],[3,'rightBtnBgColor']],z[13][3],[[7],[3,'rightBtnColor']]])
Z([3,'授权'])
Z([3,'saveImageToAlbumHandle'])
Z(z[19])
Z([a,[3,'train_wx_h5share_save_'],z[11][2]])
Z([a,z[13][1],z[22][2],z[13][3],z[22][4]])
Z([a,[[7],[3,'rightBtnTxt']]])
Z(z[5])
Z([a,[3,'background: url('],[[7],[3,'noQrcodeImg']],[3,');background-size:100% auto;background-repeat: no-repeat;background-color: #'],z[3][2]])
Z(z[9])
Z([a,z[11][1],z[11][2]])
Z(z[12])
Z([3,'img'])
Z([3,'widthFix'])
Z([[7],[3,'btnImg']])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_29_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_29=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_29=true;
var x=['./pages/train/share/share.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_29_1()
var oZ1=_n('perinfo-protect-float')
_rz(z,oZ1,'forceExitMiniapp',0,e,s,gg)
_(r,oZ1)
var l11=_n('authorizationFloat')
_rz(z,l11,'id',1,e,s,gg)
_(r,l11)
var a21=_mz(z,'view',['class',2,'style',1],[],e,s,gg)
var t31=_v()
_(a21,t31)
if(_oz(z,4,e,s,gg)){t31.wxVkey=1
var e41=_mz(z,'view',['class',5,'style',1],[],e,s,gg)
_(t31,e41)
var b51=_n('view')
_rz(z,b51,'class',7,e,s,gg)
var o61=_v()
_(b51,o61)
if(_oz(z,8,e,s,gg)){o61.wxVkey=1
var o81=_mz(z,'button',['bindtap',9,'class',1,'data-ubt-key',2,'openType',3,'style',4],[],e,s,gg)
var f91=_oz(z,14,e,s,gg)
_(o81,f91)
_(o61,o81)
}
var x71=_v()
_(b51,x71)
if(_oz(z,15,e,s,gg)){x71.wxVkey=1
var c01=_v()
_(x71,c01)
if(_oz(z,16,e,s,gg)){c01.wxVkey=1
var hA2=_mz(z,'button',['bindopensetting',17,'bindtap',1,'class',2,'data-ubt-key',3,'openType',4,'style',5],[],e,s,gg)
var oB2=_oz(z,23,e,s,gg)
_(hA2,oB2)
_(c01,hA2)
}
else{c01.wxVkey=2
var cC2=_mz(z,'button',['bindtap',24,'class',1,'data-ubt-key',2,'style',3],[],e,s,gg)
var oD2=_oz(z,28,e,s,gg)
_(cC2,oD2)
_(c01,cC2)
}
c01.wxXCkey=1
}
o61.wxXCkey=1
x71.wxXCkey=1
_(t31,b51)
}
else{t31.wxVkey=2
var lE2=_mz(z,'view',['class',29,'style',1],[],e,s,gg)
var aF2=_mz(z,'button',['bindtap',31,'data-ubt-key',1,'openType',2],[],e,s,gg)
var tG2=_mz(z,'image',['class',34,'mode',1,'src',2],[],e,s,gg)
_(aF2,tG2)
_(lE2,aF2)
_(t31,lE2)
}
t31.wxXCkey=1
_(r,a21)
var eH2=_mz(z,'view',['bindanimationend',37,'class',1],[],e,s,gg)
_(r,eH2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_29";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_29();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/share/share.wxml'] = [$gwx45_XC_29, './pages/train/share/share.wxml'];else __wxAppCode__['pages/train/share/share.wxml'] = $gwx45_XC_29( './pages/train/share/share.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/share/share.wxss'] = setCssToHead(["wx-button::after{display:none}\n.",[1],"share-page,body{height:100%;width:100%}\n.",[1],"img-box{bottom:0;left:0;position:absolute;right:0;top:0}\n.",[1],"img-mid{display:table-cell;vertical-align:middle}\n.",[1],"img-box wx-button{background-color:initial;bottom:",[0,120],";left:0;position:absolute;right:0}\n.",[1],"img-box wx-image{height:auto;width:100%}\n.",[1],"btn-box{bottom:",[0,120],";height:",[0,140],";left:0;position:absolute;right:0;text-align:center}\n.",[1],"btn-save,.",[1],"btn-share{border-radius:",[0,88],";display:inline-block;font-size:",[0,36],";height:",[0,88],";line-height:",[0,88],";margin:",[0,26]," ",[0,20],";width:",[0,280],"}\n.",[1],"btn-save::after,.",[1],"btn-share::after{border:0}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/share/share.wxss:1:272)",{path:"./pages/train/share/share.wxss"});
}$gwx45_XC_30=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_30 || [];
function gz$gwx45_XC_30_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_30_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_30=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_30=true;
var x=['./pages/train/shareLanding10/shareLanding10.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_30_1()
var oJ2=_n('view')
_(r,oJ2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_30";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_30();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding10/shareLanding10.wxml'] = [$gwx45_XC_30, './pages/train/shareLanding10/shareLanding10.wxml'];else __wxAppCode__['pages/train/shareLanding10/shareLanding10.wxml'] = $gwx45_XC_30( './pages/train/shareLanding10/shareLanding10.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding10/shareLanding10.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding10/shareLanding10.wxss"});
}$gwx45_XC_31=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_31 || [];
function gz$gwx45_XC_31_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_31_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_31=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_31=true;
var x=['./pages/train/shareLanding11/shareLanding11.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_31_1()
var oL2=_n('view')
_(r,oL2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_31";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_31();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding11/shareLanding11.wxml'] = [$gwx45_XC_31, './pages/train/shareLanding11/shareLanding11.wxml'];else __wxAppCode__['pages/train/shareLanding11/shareLanding11.wxml'] = $gwx45_XC_31( './pages/train/shareLanding11/shareLanding11.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding11/shareLanding11.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding11/shareLanding11.wxss"});
}$gwx45_XC_32=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_32 || [];
function gz$gwx45_XC_32_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_32_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_32=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_32=true;
var x=['./pages/train/shareLanding12/shareLanding12.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_32_1()
var cN2=_n('view')
_(r,cN2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_32";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_32();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding12/shareLanding12.wxml'] = [$gwx45_XC_32, './pages/train/shareLanding12/shareLanding12.wxml'];else __wxAppCode__['pages/train/shareLanding12/shareLanding12.wxml'] = $gwx45_XC_32( './pages/train/shareLanding12/shareLanding12.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding12/shareLanding12.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding12/shareLanding12.wxss"});
}$gwx45_XC_33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_33 || [];
function gz$gwx45_XC_33_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_33_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_33=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_33=true;
var x=['./pages/train/shareLanding2/shareLanding2.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_33_1()
var oP2=_n('view')
_(r,oP2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_33();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding2/shareLanding2.wxml'] = [$gwx45_XC_33, './pages/train/shareLanding2/shareLanding2.wxml'];else __wxAppCode__['pages/train/shareLanding2/shareLanding2.wxml'] = $gwx45_XC_33( './pages/train/shareLanding2/shareLanding2.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding2/shareLanding2.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding2/shareLanding2.wxss"});
}$gwx45_XC_34=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_34 || [];
function gz$gwx45_XC_34_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_34_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_34=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_34=true;
var x=['./pages/train/booking/grab/grab.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_34_1()
var oR2=_n('view')
_(r,oR2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_34";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_34();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/booking/grab/grab.wxml'] = [$gwx45_XC_34, './pages/train/booking/grab/grab.wxml'];else __wxAppCode__['pages/train/booking/grab/grab.wxml'] = $gwx45_XC_34( './pages/train/booking/grab/grab.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/booking/grab/grab.wxss'] = setCssToHead([],undefined,{path:"./pages/train/booking/grab/grab.wxss"});
}$gwx45_XC_35=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_35 || [];
function gz$gwx45_XC_35_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_35_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_35=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_35=true;
var x=['./pages/train/shareLanding3/shareLanding3.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_35_1()
var aT2=_n('view')
_(r,aT2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_35";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_35();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding3/shareLanding3.wxml'] = [$gwx45_XC_35, './pages/train/shareLanding3/shareLanding3.wxml'];else __wxAppCode__['pages/train/shareLanding3/shareLanding3.wxml'] = $gwx45_XC_35( './pages/train/shareLanding3/shareLanding3.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding3/shareLanding3.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding3/shareLanding3.wxss"});
}$gwx45_XC_36=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_36 || [];
function gz$gwx45_XC_36_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_36_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_36=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_36=true;
var x=['./pages/train/shareLanding4/shareLanding4.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_36_1()
var eV2=_n('view')
_(r,eV2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_36";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_36();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding4/shareLanding4.wxml'] = [$gwx45_XC_36, './pages/train/shareLanding4/shareLanding4.wxml'];else __wxAppCode__['pages/train/shareLanding4/shareLanding4.wxml'] = $gwx45_XC_36( './pages/train/shareLanding4/shareLanding4.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding4/shareLanding4.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding4/shareLanding4.wxss"});
}$gwx45_XC_37=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_37 || [];
function gz$gwx45_XC_37_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_37_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_37=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_37=true;
var x=['./pages/train/shareLanding5/shareLanding5.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_37_1()
var oX2=_n('view')
_(r,oX2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_37";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_37();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding5/shareLanding5.wxml'] = [$gwx45_XC_37, './pages/train/shareLanding5/shareLanding5.wxml'];else __wxAppCode__['pages/train/shareLanding5/shareLanding5.wxml'] = $gwx45_XC_37( './pages/train/shareLanding5/shareLanding5.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding5/shareLanding5.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding5/shareLanding5.wxss"});
}$gwx45_XC_38=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_38 || [];
function gz$gwx45_XC_38_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_38_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_38=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_38=true;
var x=['./pages/train/shareLanding6/shareLanding6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_38_1()
var oZ2=_n('view')
_(r,oZ2)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_38";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_38();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding6/shareLanding6.wxml'] = [$gwx45_XC_38, './pages/train/shareLanding6/shareLanding6.wxml'];else __wxAppCode__['pages/train/shareLanding6/shareLanding6.wxml'] = $gwx45_XC_38( './pages/train/shareLanding6/shareLanding6.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding6/shareLanding6.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding6/shareLanding6.wxss"});
}$gwx45_XC_39=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_39 || [];
function gz$gwx45_XC_39_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_39_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_39=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_39=true;
var x=['./pages/train/shareLanding7/shareLanding7.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_39_1()
var c22=_n('view')
_(r,c22)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_39";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_39();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding7/shareLanding7.wxml'] = [$gwx45_XC_39, './pages/train/shareLanding7/shareLanding7.wxml'];else __wxAppCode__['pages/train/shareLanding7/shareLanding7.wxml'] = $gwx45_XC_39( './pages/train/shareLanding7/shareLanding7.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding7/shareLanding7.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding7/shareLanding7.wxss"});
}$gwx45_XC_40=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_40 || [];
function gz$gwx45_XC_40_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_40_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_40=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_40=true;
var x=['./pages/train/shareLanding8/shareLanding8.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_40_1()
var o42=_n('view')
_(r,o42)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_40";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_40();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding8/shareLanding8.wxml'] = [$gwx45_XC_40, './pages/train/shareLanding8/shareLanding8.wxml'];else __wxAppCode__['pages/train/shareLanding8/shareLanding8.wxml'] = $gwx45_XC_40( './pages/train/shareLanding8/shareLanding8.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding8/shareLanding8.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding8/shareLanding8.wxss"});
}$gwx45_XC_41=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_41 || [];
function gz$gwx45_XC_41_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_41_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_41=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_41=true;
var x=['./pages/train/shareLanding9/shareLanding9.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_41_1()
var o62=_n('view')
_(r,o62)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_41";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_41();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareLanding9/shareLanding9.wxml'] = [$gwx45_XC_41, './pages/train/shareLanding9/shareLanding9.wxml'];else __wxAppCode__['pages/train/shareLanding9/shareLanding9.wxml'] = $gwx45_XC_41( './pages/train/shareLanding9/shareLanding9.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareLanding9/shareLanding9.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareLanding9/shareLanding9.wxss"});
}$gwx45_XC_42=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_42 || [];
function gz$gwx45_XC_42_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_42_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_42=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_42=true;
var x=['./pages/train/shareWebView/shareWebView.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_42_1()
var a82=_n('view')
_(r,a82)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_42";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_42();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/shareWebView/shareWebView.wxml'] = [$gwx45_XC_42, './pages/train/shareWebView/shareWebView.wxml'];else __wxAppCode__['pages/train/shareWebView/shareWebView.wxml'] = $gwx45_XC_42( './pages/train/shareWebView/shareWebView.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/shareWebView/shareWebView.wxss'] = setCssToHead([],undefined,{path:"./pages/train/shareWebView/shareWebView.wxss"});
}$gwx45_XC_43=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_43 || [];
function gz$gwx45_XC_43_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onClick'])
Z([3,'widthFix'])
Z([[7],[3,'backgroundImageUrl']])
Z([3,'width: 100%'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_43_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_43=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_43=true;
var x=['./pages/train/staticPage/staticPage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_43_1()
var e02=_n('view')
var bA3=_mz(z,'image',['bind:tap',0,'mode',1,'src',1,'style',2],[],e,s,gg)
_(e02,bA3)
_(r,e02)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_43";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_43();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/staticPage/staticPage.wxml'] = [$gwx45_XC_43, './pages/train/staticPage/staticPage.wxml'];else __wxAppCode__['pages/train/staticPage/staticPage.wxml'] = $gwx45_XC_43( './pages/train/staticPage/staticPage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/staticPage/staticPage.wxss'] = setCssToHead([],undefined,{path:"./pages/train/staticPage/staticPage.wxss"});
}$gwx45_XC_44=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_44 || [];
function gz$gwx45_XC_44_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page_title'])
Z([3,'onClickBackBtn'])
Z([3,'ifont-back'])
Z([3,'小程序测试页'])
Z([3,'block'])
Z([3,'frow'])
Z([a,[[2,'?:'],[[7],[3,'hasLogin']],[1,'已登录'],[1,'未登录']]])
Z(z[5])
Z([[2,'!'],[[7],[3,'hasLogin']]])
Z([3,'toLogin'])
Z([3,'btn-primary'])
Z([3,'background-color: #cc99ff'])
Z([3,'去登录'])
Z([[7],[3,'hasLogin']])
Z(z[5])
Z([a,[3,'mobile: '],[[2,'||'],[[7],[3,'userBindedPhoneNumber']],[1,'未绑定手机号 or 测试拿不到']]])
Z([[7],[3,'uid']])
Z(z[5])
Z([a,[3,'uid: '],[[7],[3,'uid']]])
Z([3,'copyToClipboard'])
Z(z[16])
Z([3,'复制'])
Z(z[5])
Z([a,[3,'cid: '],[[7],[3,'clientID']]])
Z(z[19])
Z([[7],[3,'clientID']])
Z(z[21])
Z(z[5])
Z([a,[3,'auth: '],[[7],[3,'auth']]])
Z(z[19])
Z([[7],[3,'auth']])
Z(z[21])
Z([[7],[3,'duid']])
Z(z[5])
Z([a,[3,'duid: '],[[7],[3,'duid']]])
Z(z[19])
Z(z[32])
Z(z[21])
Z(z[5])
Z([3,'width: 80%;'])
Z([a,[3,'openid: '],[[7],[3,'openid']]])
Z(z[19])
Z([[7],[3,'openid']])
Z(z[21])
Z([[6],[[7],[3,'abtest']],[3,'cashbackAbTest']])
Z(z[5])
Z(z[39])
Z([a,[3,'abtest: '],[[6],[[7],[3,'abtest']],[3,'cashbackAbTest']]])
Z(z[19])
Z(z[42])
Z(z[21])
Z(z[4])
Z(z[5])
Z([3,'网络环境'])
Z([3,'envChange'])
Z([3,'radio-group'])
Z([[7],[3,'itemsEnv']])
Z([3,'radio'])
Z([[6],[[7],[3,'item']],[3,'checked']])
Z([[6],[[7],[3,'item']],[3,'value']])
Z([a,[[6],[[7],[3,'item']],[3,'name']],[3,'\n                    ']])
Z(z[5])
Z([3,'是否开启mock调试'])
Z([3,'onProxyMockChange'])
Z([[7],[3,'enableProxyMock']])
Z([3,'block url-box'])
Z([3,'hd'])
Z([3,'跳转工具'])
Z([3,'url-input'])
Z([3,'onInputUrl'])
Z([3,'-1'])
Z([3,'url或小程序path'])
Z([3,'height: 88rpx;padding:0 88rpx 0 10rpx;'])
Z([[7],[3,'url']])
Z([3,'scanCode'])
Z([3,'scan-code'])
Z([3,'码'])
Z(z[5])
Z([3,'margin-top: 20rpx;'])
Z([3,'routeToPage'])
Z(z[10])
Z([3,'navigate'])
Z([3,'relaunchToPage'])
Z(z[10])
Z([3,'margin-left: 20rpx'])
Z([3,'relaunch'])
Z(z[68])
Z([3,'onInputOid'])
Z(z[70])
Z([3,'订单号'])
Z(z[72])
Z([[7],[3,'oid']])
Z([3,'routeToDetail'])
Z(z[75])
Z([3,'跳'])
Z([[6],[[7],[3,'urlList']],[3,'length']])
Z([a,[3,'block url-record '],[[2,'?:'],[[7],[3,'openUrlList']],[1,'open'],[1,'']]])
Z(z[5])
Z([3,'全部跳转记录'])
Z([3,'onUrlListSwitchChange'])
Z([[7],[3,'openUrlList']])
Z([3,'item'])
Z([[7],[3,'urlList']])
Z([3,'index'])
Z([3,'url-item'])
Z([3,'onClickUrl'])
Z([3,'url'])
Z([[7],[3,'item']])
Z([a,[[7],[3,'item']]])
Z([3,'block h5-auth-box'])
Z(z[66])
Z([3,'从H5获取登录态(开发中)'])
Z(z[5])
Z([3,'getAuthFromH5'])
Z(z[10])
Z([3,'获取'])
Z([3,'block store-box'])
Z(z[66])
Z([3,'本地缓存'])
Z([3,'onInputStoreKey'])
Z([3,'store-input'])
Z([3,'storage key'])
Z([[7],[3,'storageKey']])
Z([3,'store-common'])
Z([[7],[3,'commonStoreKey']])
Z(z[103])
Z([3,'onClickCommonStoreKey'])
Z(z[107])
Z([a,z[108][1]])
Z([3,'onInputStoreValue'])
Z([3,'store-textarea'])
Z(z[70])
Z([3,'storage value'])
Z([[7],[3,'storageValue']])
Z(z[5])
Z([3,'getStorage'])
Z(z[10])
Z([3,'查询'])
Z([3,'setStorage'])
Z(z[10])
Z(z[84])
Z([3,'设置'])
Z(z[19])
Z([3,'store-res'])
Z([[7],[3,'storageRes']])
Z([a,[3,'\n            '],[[7],[3,'storageRes']],[3,'\n        ']])
Z([3,'clearStorage'])
Z(z[10])
Z([3,'清空全部缓存'])
Z(z[4])
Z([[2,'||'],[[7],[3,'nickName']],[[7],[3,'avatarUrl']]])
Z([3,'display: flex'])
Z(z[5])
Z([3,'border-radius: 50%'])
Z([[7],[3,'avatarUrl']])
Z([3,'width: 60rpx; height: 60rpx;'])
Z(z[5])
Z(z[84])
Z([a,[[7],[3,'nickName']]])
Z(z[5])
Z([3,'没有头像和昵称'])
Z(z[5])
Z([3,'getUserProfile'])
Z(z[10])
Z([3,'获得昵称和头像'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_44_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_44=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_44=true;
var x=['./pages/train/subpages/testpage/testpage.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_44_1()
var xC3=_n('view')
var oD3=_n('view')
_rz(z,oD3,'class',0,e,s,gg)
var fE3=_mz(z,'text',['bindtap',1,'class',1],[],e,s,gg)
_(oD3,fE3)
var cF3=_n('text')
var hG3=_oz(z,3,e,s,gg)
_(cF3,hG3)
_(oD3,cF3)
_(xC3,oD3)
var oH3=_n('view')
_rz(z,oH3,'class',4,e,s,gg)
var tM3=_n('view')
_rz(z,tM3,'class',5,e,s,gg)
var eN3=_n('text')
var bO3=_oz(z,6,e,s,gg)
_(eN3,bO3)
_(tM3,eN3)
_(oH3,tM3)
var oP3=_n('view')
_rz(z,oP3,'class',7,e,s,gg)
var xQ3=_v()
_(oP3,xQ3)
if(_oz(z,8,e,s,gg)){xQ3.wxVkey=1
var oR3=_mz(z,'button',['bindtap',9,'class',1,'style',2],[],e,s,gg)
var fS3=_oz(z,12,e,s,gg)
_(oR3,fS3)
_(xQ3,oR3)
}
xQ3.wxXCkey=1
_(oH3,oP3)
var cI3=_v()
_(oH3,cI3)
if(_oz(z,13,e,s,gg)){cI3.wxVkey=1
var cT3=_n('view')
_rz(z,cT3,'class',14,e,s,gg)
var hU3=_n('text')
var oV3=_oz(z,15,e,s,gg)
_(hU3,oV3)
_(cT3,hU3)
_(cI3,cT3)
}
var oJ3=_v()
_(oH3,oJ3)
if(_oz(z,16,e,s,gg)){oJ3.wxVkey=1
var cW3=_n('view')
_rz(z,cW3,'class',17,e,s,gg)
var oX3=_n('text')
var lY3=_oz(z,18,e,s,gg)
_(oX3,lY3)
_(cW3,oX3)
var aZ3=_mz(z,'text',['bindtap',19,'data-clip-data',1],[],e,s,gg)
var t13=_oz(z,21,e,s,gg)
_(aZ3,t13)
_(cW3,aZ3)
_(oJ3,cW3)
}
var e23=_n('view')
_rz(z,e23,'class',22,e,s,gg)
var b33=_n('text')
var o43=_oz(z,23,e,s,gg)
_(b33,o43)
_(e23,b33)
var x53=_mz(z,'text',['bindtap',24,'data-clip-data',1],[],e,s,gg)
var o63=_oz(z,26,e,s,gg)
_(x53,o63)
_(e23,x53)
_(oH3,e23)
var f73=_n('view')
_rz(z,f73,'class',27,e,s,gg)
var c83=_n('text')
var h93=_oz(z,28,e,s,gg)
_(c83,h93)
_(f73,c83)
var o03=_mz(z,'text',['bindtap',29,'data-clip-data',1],[],e,s,gg)
var cA4=_oz(z,31,e,s,gg)
_(o03,cA4)
_(f73,o03)
_(oH3,f73)
var lK3=_v()
_(oH3,lK3)
if(_oz(z,32,e,s,gg)){lK3.wxVkey=1
var oB4=_n('view')
_rz(z,oB4,'class',33,e,s,gg)
var lC4=_n('text')
var aD4=_oz(z,34,e,s,gg)
_(lC4,aD4)
_(oB4,lC4)
var tE4=_mz(z,'text',['bindtap',35,'data-clip-data',1],[],e,s,gg)
var eF4=_oz(z,37,e,s,gg)
_(tE4,eF4)
_(oB4,tE4)
_(lK3,oB4)
}
var bG4=_n('view')
_rz(z,bG4,'class',38,e,s,gg)
var oH4=_n('text')
_rz(z,oH4,'style',39,e,s,gg)
var xI4=_oz(z,40,e,s,gg)
_(oH4,xI4)
_(bG4,oH4)
var oJ4=_mz(z,'text',['bindtap',41,'data-clip-data',1],[],e,s,gg)
var fK4=_oz(z,43,e,s,gg)
_(oJ4,fK4)
_(bG4,oJ4)
_(oH3,bG4)
var aL3=_v()
_(oH3,aL3)
if(_oz(z,44,e,s,gg)){aL3.wxVkey=1
var cL4=_n('view')
_rz(z,cL4,'class',45,e,s,gg)
var hM4=_n('text')
_rz(z,hM4,'style',46,e,s,gg)
var oN4=_oz(z,47,e,s,gg)
_(hM4,oN4)
_(cL4,hM4)
var cO4=_mz(z,'text',['bindtap',48,'data-clip-data',1],[],e,s,gg)
var oP4=_oz(z,50,e,s,gg)
_(cO4,oP4)
_(cL4,cO4)
_(aL3,cL4)
}
cI3.wxXCkey=1
oJ3.wxXCkey=1
lK3.wxXCkey=1
aL3.wxXCkey=1
_(xC3,oH3)
var lQ4=_n('view')
_rz(z,lQ4,'class',51,e,s,gg)
var aR4=_n('view')
_rz(z,aR4,'class',52,e,s,gg)
var tS4=_n('text')
var eT4=_oz(z,53,e,s,gg)
_(tS4,eT4)
_(aR4,tS4)
var bU4=_n('view')
var oV4=_mz(z,'radio-group',['bindchange',54,'class',1],[],e,s,gg)
var xW4=_v()
_(oV4,xW4)
var oX4=function(cZ4,fY4,h14,gg){
var c34=_n('label')
_rz(z,c34,'class',57,cZ4,fY4,gg)
var o44=_mz(z,'radio',['checked',58,'value',1],[],cZ4,fY4,gg)
_(c34,o44)
var l54=_oz(z,60,cZ4,fY4,gg)
_(c34,l54)
_(h14,c34)
return h14
}
xW4.wxXCkey=2
_2z(z,56,oX4,e,s,gg,xW4,'item','index','')
_(bU4,oV4)
_(aR4,bU4)
_(lQ4,aR4)
var a64=_n('view')
_rz(z,a64,'class',61,e,s,gg)
var t74=_n('text')
var e84=_oz(z,62,e,s,gg)
_(t74,e84)
_(a64,t74)
var b94=_mz(z,'switch',['bindchange',63,'checked',1],[],e,s,gg)
_(a64,b94)
_(lQ4,a64)
_(xC3,lQ4)
var o04=_n('view')
_rz(z,o04,'class',65,e,s,gg)
var oB5=_n('view')
_rz(z,oB5,'class',66,e,s,gg)
var fC5=_oz(z,67,e,s,gg)
_(oB5,fC5)
_(o04,oB5)
var cD5=_n('view')
_rz(z,cD5,'class',68,e,s,gg)
var hE5=_mz(z,'input',['bindinput',69,'maxlength',1,'placeholder',2,'style',3,'value',4],[],e,s,gg)
_(cD5,hE5)
var oF5=_mz(z,'view',['bindtap',74,'class',1],[],e,s,gg)
var cG5=_oz(z,76,e,s,gg)
_(oF5,cG5)
_(cD5,oF5)
_(o04,cD5)
var oH5=_mz(z,'view',['class',77,'style',1],[],e,s,gg)
var lI5=_mz(z,'button',['bindtap',79,'class',1],[],e,s,gg)
var aJ5=_oz(z,81,e,s,gg)
_(lI5,aJ5)
_(oH5,lI5)
var tK5=_mz(z,'button',['bindtap',82,'class',1,'style',2],[],e,s,gg)
var eL5=_oz(z,85,e,s,gg)
_(tK5,eL5)
_(oH5,tK5)
_(o04,oH5)
var bM5=_n('view')
_rz(z,bM5,'class',86,e,s,gg)
var oN5=_mz(z,'input',['bindinput',87,'maxlength',1,'placeholder',2,'style',3,'value',4],[],e,s,gg)
_(bM5,oN5)
var xO5=_mz(z,'button',['bindtap',92,'class',1],[],e,s,gg)
var oP5=_oz(z,94,e,s,gg)
_(xO5,oP5)
_(bM5,xO5)
_(o04,bM5)
var xA5=_v()
_(o04,xA5)
if(_oz(z,95,e,s,gg)){xA5.wxVkey=1
var fQ5=_n('view')
_rz(z,fQ5,'class',96,e,s,gg)
var cR5=_n('view')
_rz(z,cR5,'class',97,e,s,gg)
var hS5=_oz(z,98,e,s,gg)
_(cR5,hS5)
var oT5=_mz(z,'switch',['bindchange',99,'checked',1],[],e,s,gg)
_(cR5,oT5)
_(fQ5,cR5)
var cU5=_v()
_(fQ5,cU5)
var oV5=function(aX5,lW5,tY5,gg){
var b15=_n('view')
_rz(z,b15,'class',104,aX5,lW5,gg)
var o25=_mz(z,'view',['bindtap',105,'class',1,'data-url',2],[],aX5,lW5,gg)
var x35=_oz(z,108,aX5,lW5,gg)
_(o25,x35)
_(b15,o25)
_(tY5,b15)
return tY5
}
cU5.wxXCkey=2
_2z(z,102,oV5,e,s,gg,cU5,'item','index','index')
_(xA5,fQ5)
}
xA5.wxXCkey=1
_(xC3,o04)
var o45=_n('view')
_rz(z,o45,'class',109,e,s,gg)
var f55=_n('view')
_rz(z,f55,'class',110,e,s,gg)
var c65=_oz(z,111,e,s,gg)
_(f55,c65)
_(o45,f55)
var h75=_n('view')
_rz(z,h75,'class',112,e,s,gg)
var o85=_mz(z,'button',['bindtap',113,'class',1],[],e,s,gg)
var c95=_oz(z,115,e,s,gg)
_(o85,c95)
_(h75,o85)
_(o45,h75)
_(xC3,o45)
var o05=_n('view')
_rz(z,o05,'class',116,e,s,gg)
var lA6=_n('view')
_rz(z,lA6,'class',117,e,s,gg)
var aB6=_oz(z,118,e,s,gg)
_(lA6,aB6)
_(o05,lA6)
var tC6=_n('view')
var eD6=_mz(z,'input',['bindinput',119,'class',1,'placeholder',2,'value',3],[],e,s,gg)
_(tC6,eD6)
var bE6=_n('view')
_rz(z,bE6,'class',123,e,s,gg)
var oF6=_v()
_(bE6,oF6)
var xG6=function(fI6,oH6,cJ6,gg){
var oL6=_mz(z,'text',['bindtap',126,'data-key',1],[],fI6,oH6,gg)
var cM6=_oz(z,128,fI6,oH6,gg)
_(oL6,cM6)
_(cJ6,oL6)
return cJ6
}
oF6.wxXCkey=2
_2z(z,124,xG6,e,s,gg,oF6,'item','index','index')
_(tC6,bE6)
var oN6=_mz(z,'textarea',['bindinput',129,'class',1,'maxlength',2,'placeholder',3,'value',4],[],e,s,gg)
_(tC6,oN6)
_(o05,tC6)
var lO6=_n('view')
_rz(z,lO6,'class',134,e,s,gg)
var aP6=_mz(z,'button',['bindtap',135,'class',1],[],e,s,gg)
var tQ6=_oz(z,137,e,s,gg)
_(aP6,tQ6)
_(lO6,aP6)
var eR6=_mz(z,'button',['bindtap',138,'class',1,'style',2],[],e,s,gg)
var bS6=_oz(z,141,e,s,gg)
_(eR6,bS6)
_(lO6,eR6)
_(o05,lO6)
var oT6=_mz(z,'view',['bindtap',142,'class',1,'data-clip-data',2],[],e,s,gg)
var xU6=_oz(z,145,e,s,gg)
_(oT6,xU6)
_(o05,oT6)
var oV6=_mz(z,'button',['bindtap',146,'class',1],[],e,s,gg)
var fW6=_oz(z,148,e,s,gg)
_(oV6,fW6)
_(o05,oV6)
_(xC3,o05)
var cX6=_n('view')
_rz(z,cX6,'class',149,e,s,gg)
var hY6=_v()
_(cX6,hY6)
if(_oz(z,150,e,s,gg)){hY6.wxVkey=1
var oZ6=_n('view')
_rz(z,oZ6,'style',151,e,s,gg)
var c16=_mz(z,'view',['class',152,'style',1],[],e,s,gg)
var o26=_mz(z,'image',['src',154,'style',1],[],e,s,gg)
_(c16,o26)
_(oZ6,c16)
var l36=_mz(z,'view',['class',156,'style',1],[],e,s,gg)
var a46=_oz(z,158,e,s,gg)
_(l36,a46)
_(oZ6,l36)
_(hY6,oZ6)
}
else{hY6.wxVkey=2
var t56=_n('view')
_rz(z,t56,'class',159,e,s,gg)
var e66=_oz(z,160,e,s,gg)
_(t56,e66)
_(hY6,t56)
var b76=_n('view')
_rz(z,b76,'class',161,e,s,gg)
var o86=_mz(z,'button',['bindtap',162,'class',1],[],e,s,gg)
var x96=_oz(z,164,e,s,gg)
_(o86,x96)
_(b76,o86)
_(hY6,b76)
}
hY6.wxXCkey=1
_(xC3,cX6)
_(r,xC3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_44";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_44();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/subpages/testpage/testpage.wxml'] = [$gwx45_XC_44, './pages/train/subpages/testpage/testpage.wxml'];else __wxAppCode__['pages/train/subpages/testpage/testpage.wxml'] = $gwx45_XC_44( './pages/train/subpages/testpage/testpage.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/subpages/testpage/testpage.wxss'] = setCssToHead([[2,"./pages/train/common/iconfont.wxss"],"body{background-color:#eee;margin:",[0,20],";padding-bottom:calc(env(safe-area-inset-bottom) + ",[0,10],");width:calc(100% - ",[0,20],"*2)}\n.",[1],"page_title{align-items:center;display:flex;font-size:",[0,48],";height:",[0,120],";justify-content:space-around;margin-top:env(safe-area-inset-top)}\n.",[1],"ifont-back{left:0;padding:",[0,20],";position:absolute}\n.",[1],"block{background:#fff;border-radius:",[0,24],";margin-bottom:",[0,20],";padding:",[0,15],"}\n.",[1],"frow{align-items:center;display:flex;justify-content:space-between;padding:",[0,15]," 0}\n.",[1],"frow wx-text{word-wrap:break-word;max-width:90%;overflow:hidden}\nwx-button{line-height:2;width:100%}\nwx-button::after,wx-button::before{display:none}\n.",[1],"hd{font-size:",[0,36],";margin-bottom:",[0,20],"}\n.",[1],"url-input{border-bottom:",[0,1]," solid #0086f6;height:",[0,88],";position:relative}\n.",[1],"scan-code{background:none;bottom:0;color:#0086f6;height:",[0,88],";line-height:",[0,88],";position:absolute;right:0;text-align:center;width:",[0,88],"}\n.",[1],"url-record{max-height:",[0,140],";overflow:hidden;transition:all .5s ease-in-out}\n.",[1],"url-record.",[1],"open{max-height:",[0,1000],"}\n.",[1],"url-item{border-bottom:",[0,1]," solid #ddd;overflow:scroll}\n.",[1],"url-item::-webkit-scrollbar{display:none}\n.",[1],"url{padding:",[0,20]," 0;white-space:nowrap}\n.",[1],"store-res{margin-bottom:",[0,20],";word-break:break-word}\n.",[1],"store-input{border:",[0,1]," solid #0086f6;border-radius:",[0,12],";height:",[0,88],";margin-bottom:",[0,10],";padding:0 ",[0,10],"}\n.",[1],"store-textarea{width:100%}\n.",[1],"store-common{font-size:0;margin-bottom:",[0,20],";overflow-x:scroll;overflow-y:hidden}\n.",[1],"store-common wx-text{color:#0086f6;font-size:",[0,18],";margin-right:",[0,20],";padding:",[0,15]," 0}\n.",[1],"store-common::-webkit-scrollbar{display:none}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/subpages/testpage/testpage.wxss:1:1)",{path:"./pages/train/subpages/testpage/testpage.wxss"});
}$gwx45_XC_45=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_45 || [];
function gz$gwx45_XC_45_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_45_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_45=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_45=true;
var x=['./pages/train/booking/ordinary/ordinary.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_45_1()
var fA7=_n('view')
_(r,fA7)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_45";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_45();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/booking/ordinary/ordinary.wxml'] = [$gwx45_XC_45, './pages/train/booking/ordinary/ordinary.wxml'];else __wxAppCode__['pages/train/booking/ordinary/ordinary.wxml'] = $gwx45_XC_45( './pages/train/booking/ordinary/ordinary.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/booking/ordinary/ordinary.wxss'] = setCssToHead([],undefined,{path:"./pages/train/booking/ordinary/ordinary.wxss"});
}$gwx45_XC_46=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_46 || [];
function gz$gwx45_XC_46_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'clickSubscribe'])
Z([3,'wrap'])
Z([a,[3,'train_wx_subscribe_'],[[7],[3,'ubtKey']]])
Z([a,[3,'background: url('],[[7],[3,'bgUrl']],[3,');background-size:100% auto;background-repeat: no-repeat']])
Z([3,'top-bar'])
Z([a,[3,'padding-top: '],[[7],[3,'statusBarHeight']],[3,'px']])
Z([3,'goBack'])
Z([3,'ifont-back'])
Z([3,'btn'])
Z([3,'img'])
Z([3,'widthFix'])
Z([[7],[3,'btnUrl']])
Z([[2,'=='],[[7],[3,'showType']],[1,'success']])
Z([3,'blackmask'])
Z([3,'pop-mid pop-model'])
Z([3,'pop-model-bd'])
Z([3,'txt'])
Z([3,'订阅成功'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'channel']],[1,'h5']],[[2,'=='],[[7],[3,'from']],[1,'mp']]])
Z([3,'pop-model-btn'])
Z([3,'backToPreviousInMp'])
Z([3,'btn-submit'])
Z([3,'返回活动'])
Z([[2,'&&'],[[2,'=='],[[7],[3,'channel']],[1,'h5']],[[2,'=='],[[7],[3,'from']],[1,'app']]])
Z(z[19])
Z([[7],[3,'launchAPPUrl']])
Z([3,'launchAppError'])
Z([3,'backToPreviousApp'])
Z(z[21])
Z([3,'submit'])
Z([3,'launchApp'])
Z([3,'返回APP'])
Z([3,'viewReadyHandle'])
Z([3,'view-check'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_46_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_46=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_46=true;
var x=['./pages/train/subscribe/subscribe.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_46_1()
var oD7=_mz(z,'view',['bindtap',0,'class',1,'data-ubt-key',1,'style',2],[],e,s,gg)
var cE7=_mz(z,'view',['class',4,'style',1],[],e,s,gg)
var oF7=_mz(z,'view',['catch:tap',6,'class',1],[],e,s,gg)
_(cE7,oF7)
_(oD7,cE7)
var lG7=_n('view')
_rz(z,lG7,'class',8,e,s,gg)
var aH7=_mz(z,'image',['class',9,'mode',1,'src',2],[],e,s,gg)
_(lG7,aH7)
_(oD7,lG7)
_(r,oD7)
var hC7=_v()
_(r,hC7)
if(_oz(z,12,e,s,gg)){hC7.wxVkey=1
var tI7=_n('view')
_rz(z,tI7,'class',13,e,s,gg)
_(hC7,tI7)
var eJ7=_n('view')
_rz(z,eJ7,'class',14,e,s,gg)
var xM7=_n('view')
_rz(z,xM7,'class',15,e,s,gg)
var oN7=_n('view')
_rz(z,oN7,'class',16,e,s,gg)
var fO7=_oz(z,17,e,s,gg)
_(oN7,fO7)
_(xM7,oN7)
_(eJ7,xM7)
var bK7=_v()
_(eJ7,bK7)
if(_oz(z,18,e,s,gg)){bK7.wxVkey=1
var cP7=_n('view')
_rz(z,cP7,'class',19,e,s,gg)
var hQ7=_mz(z,'button',['bindtap',20,'class',1],[],e,s,gg)
var oR7=_oz(z,22,e,s,gg)
_(hQ7,oR7)
_(cP7,hQ7)
_(bK7,cP7)
}
var oL7=_v()
_(eJ7,oL7)
if(_oz(z,23,e,s,gg)){oL7.wxVkey=1
var cS7=_n('view')
_rz(z,cS7,'class',24,e,s,gg)
var oT7=_mz(z,'button',['appParameter',25,'binderror',1,'bindtap',2,'class',3,'formType',4,'openType',5],[],e,s,gg)
var lU7=_oz(z,31,e,s,gg)
_(oT7,lU7)
_(cS7,oT7)
_(oL7,cS7)
}
bK7.wxXCkey=1
oL7.wxXCkey=1
_(hC7,eJ7)
}
var aV7=_mz(z,'view',['bindanimationend',32,'class',1],[],e,s,gg)
_(r,aV7)
hC7.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_46";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_46();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/subscribe/subscribe.wxml'] = [$gwx45_XC_46, './pages/train/subscribe/subscribe.wxml'];else __wxAppCode__['pages/train/subscribe/subscribe.wxml'] = $gwx45_XC_46( './pages/train/subscribe/subscribe.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/subscribe/subscribe.wxss'] = setCssToHead([[2,"./pages/train/common/iconfont.wxss"],"body{background:#eef1f6}\n.",[1],"wrap{bottom:0;top:0}\n.",[1],"wrap,.",[1],"wrap .",[1],"btn{left:0;position:absolute;right:0}\n.",[1],"wrap .",[1],"btn{bottom:",[0,120],";padding:0 ",[0,60],"}\n.",[1],"wrap wx-image{height:auto;width:100%}\n.",[1],"blackmask{background:rgba(0,0,0,.7);bottom:0;left:0;position:fixed;right:0;top:0;z-index:960}\n.",[1],"pop-mid{left:50%;position:fixed;top:50%;transform:translate(-50%,-50%);z-index:1000}\n.",[1],"pop-model{background:#fff;border-radius:.8rem;box-sizing:border-box;padding:",[0,40],";width:",[0,600],"}\n.",[1],"pop-model-bd{color:#666;font-size:",[0,28],";line-height:",[0,40],";margin:",[0,40]," ",[0,12]," 0;text-align:center}\n.",[1],"pop-model-btn{display:flex;margin-top:",[0,60],"}\n.",[1],"pop-model-btn wx-button{border-radius:.3rem;flex:1;font-size:",[0,32],";height:",[0,88],";line-height:",[0,88],";margin-right:",[0,24],"}\n.",[1],"pop-model-btn wx-button:last-child{margin-right:0}\n.",[1],"pop-model-btn wx-button::after{border:0}\n.",[1],"pop-model-btn .",[1],"btn-cancel{background:#fff;border:.05rem solid #eee;color:#666}\n.",[1],"pop-model-btn .",[1],"btn-submit{background:#0086f6;color:#fff;font-weight:600}\n.",[1],"top-bar{color:#fff;height:",[0,88],";left:0;padding-top:env(safe-area-inset-top);position:fixed;right:0;text-align:center;top:0;-webkit-transition:background .3s ease-in-out;transition:background .3s ease-in-out;width:100%;z-index:100}\n.",[1],"ifont-back{background:url(https://images3.c-ctrip.com/train/activity/20211101-ctrip-spring-calendar/fixed-txt.png) no-repeat;background-size:cover;bottom:",[0,12],";font-size:",[0,24],";font-weight:700;height:",[0,68],";left:",[0,24],";line-height:",[0,68],";position:absolute;width:",[0,68],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/subscribe/subscribe.wxss:1:1)",{path:"./pages/train/subscribe/subscribe.wxss"});
}$gwx45_XC_47=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_47 || [];
function gz$gwx45_XC_47_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_47_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_47=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_47=true;
var x=['./pages/train/unlimitQRCode/unlimitQRCode.wxml','../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_47_1()
var eX7=e_[x[0]].i
_ai(eX7,x[1],e_,x[0],1,1)
var bY7=_v()
_(r,bY7)
var oZ7=_oz(z,0,e,s,gg)
var x17=_gd(x[0],oZ7,e_,d_)
if(x17){
var o27={}
var cur_globalf=gg.f
bY7.wxXCkey=3
x17(o27,o27,bY7,gg)
gg.f=cur_globalf
}
else _w(oZ7,x[0],2,14)
eX7.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_47";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_47();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_47, './pages/train/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_47( './pages/train/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_48=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_48 || [];
function gz$gwx45_XC_48_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'canWebView']])
Z([[7],[3,'url']])
Z([3,'webPostMessage'])
Z(z[1])
Z([a,[[7],[3,'wsg']]])
Z([3,'亲爱的用户，您的微信版本太低啦，快去升级微信把'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_48_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_48=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_48=true;
var x=['./pages/train/webview/webview.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_48_1()
var c47=_n('view')
var h57=_v()
_(c47,h57)
if(_oz(z,0,e,s,gg)){h57.wxVkey=1
var o67=_v()
_(h57,o67)
if(_oz(z,1,e,s,gg)){o67.wxVkey=1
var c77=_mz(z,'web-view',['bindmessage',2,'src',1],[],e,s,gg)
_(o67,c77)
}
else{o67.wxVkey=2
var o87=_n('view')
var l97=_oz(z,4,e,s,gg)
_(o87,l97)
_(o67,o87)
}
o67.wxXCkey=1
}
else{h57.wxVkey=2
var a07=_n('view')
var tA8=_oz(z,5,e,s,gg)
_(a07,tA8)
_(h57,a07)
}
h57.wxXCkey=1
_(r,c47)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_48";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_48();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/webview/webview.wxml'] = [$gwx45_XC_48, './pages/train/webview/webview.wxml'];else __wxAppCode__['pages/train/webview/webview.wxml'] = $gwx45_XC_48( './pages/train/webview/webview.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/webview/webview.wxss'] = setCssToHead([".",[1],"icon.",[1],"icon-que,.",[1],"icon.",[1],"icon-radio{background:#fff;border:1px solid #19a0f0;border-radius:50%;height:",[0,36],";position:absolute;width:",[0,36],"}\n.",[1],"current .",[1],"icon-radio{background:#19a0f0}\n.",[1],"current .",[1],"icon-radio::after{border-bottom:1px solid #fff;border-left:1px solid #fff;content:\x22\x22;height:",[0,10],";position:absolute;-webkit-transform:rotate(-45deg);transform:rotate(-45deg);width:",[0,20],"}\n.",[1],"triangle{border-left:",[0,18]," solid transparent;border-right:",[0,18]," solid transparent;border-top:",[0,18]," solid #fff;height:0;margin-left:25%;width:0}\n.",[1],"css-tick{border-bottom:",[0,2]," solid #a1d737;border-left:",[0,2]," solid #a1d737;content:\x22\x22;height:",[0,10],";-webkit-transform:rotate(-45deg);transform:rotate(-45deg);width:",[0,20],"}\n.",[1],"red{color:#f25306}\n.",[1],"cpinkgray{color:#999}\n.",[1],"placeholder-color{color:#ccc;font-size:",[0,28],"}\n.",[1],"jt-info{border:",[0,1]," solid hsla(0,0%,100%,.6);border-radius:",[0,36],";color:hsla(0,0%,100%,.8);display:block;font-size:",[0,24],";height:",[0,36],";line-height:",[0,36],";margin:0 auto;position:relative;width:",[0,144],"}\n.",[1],"jt-info::before{background:#19a0f0;border:1px solid #fff;border-radius:10px;box-sizing:border-box;content:\x22经停信息\x22;font-size:",[0,40],";height:",[0,80],";left:0;line-height:",[0,80],";position:absolute;top:0;-webkit-transform:scale(.5);transform:scale(.5);-webkit-transform-origin:left top;transform-origin:left top;width:200%;z-index:0}\n.",[1],"jt-info::after{background:hsla(0,0%,100%,.5);content:\x22\x22;height:1px;left:50%;margin-left:",[0,-90],";position:absolute;top:",[0,20],";width:",[0,180],";z-index:-1}\n.",[1],"train-list.",[1],"combo-wrap .",[1],"combo{min-height:",[0,70],";padding:",[0,20]," ",[0,24]," ",[0,20]," ",[0,0],";position:relative}\n.",[1],"train-list.",[1],"combo-wrap .",[1],"combo .",[1],"i-img{height:",[0,50],";left:0;margin-top:",[0,-25],";position:absolute;top:50%;width:",[0,50],"}\n.",[1],"train-list.",[1],"combo-wrap .",[1],"combo .",[1],"tit{font-size:",[0,30],";font-weight:600;line-height:",[0,40],";margin-bottom:",[0,8],"}\n.",[1],"train-list.",[1],"combo-wrap .",[1],"combo .",[1],"txt{color:#999;font-size:",[0,24],";line-height:",[0,30],"}\n.",[1],"train-list.",[1],"combo-wrap .",[1],"combo .",[1],"btn-switch{position:absolute;right:",[0,24],";top:50%;transform:translateY(-50%)}\n.",[1],"pop-white.",[1],"modal-box{padding:0}\n.",[1],"pop-refund{padding:",[0,40],"}\n.",[1],"pop-refund .",[1],"tit{font-size:",[0,36],";text-align:center}\n.",[1],"pop-refund-list{margin:",[0,30]," 0}\n.",[1],"pop-refund-list .",[1],"item{font-size:",[0,32],";line-height:",[0,60],"}\n.",[1],"pop-refund-list .",[1],"item .",[1],"pop-price{color:#ff6913;float:right}\n.",[1],"pop-refund-info{color:#999}\n.",[1],"pop-refund-info .",[1],"item{font-size:",[0,26],";line-height:",[0,36],";margin-bottom:",[0,10],";padding-left:",[0,30],";position:relative}\n.",[1],"pop-refund-info .",[1],"item::before{background:#ccc;border-radius:",[0,12],";content:\x22\x22;height:",[0,12],";left:0;position:absolute;top:",[0,12],";width:",[0,12],"}\n.",[1],"pop-btn{display:flex}\n.",[1],"pop-btn wx-button{border-radius:4px;flex:1;height:",[0,80],";line-height:",[0,80],"}\n.",[1],"pop-btn .",[1],"btn-white{background:#fff;color:#19a0f0;font-size:",[0,32],"}\n.",[1],"pop-btn .",[1],"btn-white::after{border:0}\n.",[1],"pop-btn .",[1],"btn-white_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"pop-btn .",[1],"btn-cancel{border:1px solid #e0e0e0;color:#666;font-size:",[0,32],";margin-right:",[0,30],"}\n.",[1],"pop-btn .",[1],"btn-submit{background:#19a0f0;color:#fff;font-size:",[0,32],";font-weight:600}\n.",[1],"icon-closed{height:",[0,60],";position:absolute;right:",[0,0],";top:",[0,0],";width:",[0,60],"}\n.",[1],"icon-closed::after,.",[1],"icon-closed::before{background:#19a0f0;content:\x22\x22;height:",[0,28],";left:50%;margin:",[0,-14]," 0 0 ",[0,-1],";position:absolute;top:50%;width:1px}\n.",[1],"icon-closed::before{transform:rotate(45deg)}\n.",[1],"icon-closed::after{transform:rotate(-45deg)}\n.",[1],"go-home{background:url(http://images3.c-ctrip.com/train/wechat/fanxian/go-index.png) no-repeat;background-size:cover;bottom:",[0,40],";height:",[0,94],";position:fixed;right:",[0,30],";width:",[0,94],"}\n.",[1],"pop-newbox{padding:",[0,100]," ",[0,45]," ",[0,45],";position:relative}\n.",[1],"pop-newbox .",[1],"icon-tips{background:url(http://images3.c-ctrip.com/train/wxapp/icon-tips.png) no-repeat;background-size:cover}\n.",[1],"pop-newbox .",[1],"icon-anxin,.",[1],"pop-newbox .",[1],"icon-tips{height:",[0,130],";left:50%;margin-left:",[0,-65],";position:absolute;top:",[0,-55],";width:",[0,130],"}\n.",[1],"pop-newbox .",[1],"icon-anxin{background:url(http://images3.c-ctrip.com/train/wxapp/icon-anxin.png) no-repeat;background-size:cover}\n.",[1],"pop-newbox .",[1],"tit{font-size:",[0,44],";font-weight:600;margin-bottom:",[0,40],";text-align:center}\n.",[1],"pop-newbox .",[1],"txt{color:#666;font-size:",[0,30],";line-height:",[0,46],"}\n.",[1],"pop-newbox .",[1],"item{color:#666;line-height:",[0,46],";margin-top:",[0,32],";padding-left:",[0,30],";position:relative}\n.",[1],"pop-newbox .",[1],"item::before{background:#e6e6e6;border-radius:",[0,12],";content:\x22\x22;height:",[0,12],";left:0;position:absolute;top:",[0,17],";width:",[0,12],"}\n.",[1],"pop-newbox .",[1],"btn-ok{background:#19a0f0;color:#fff;font-size:",[0,32],";height:",[0,80],";line-height:",[0,80],";margin-top:",[0,40],";padding:0}\n.",[1],"pop-newbox .",[1],"btn-ok::after{border:0}\n.",[1],"pop-newbox .",[1],"btn-ok_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"torage{color:#ff6913}\n.",[1],"pop-sfhy{padding:",[0,100]," ",[0,45]," ",[0,45],";position:relative}\n.",[1],"pop-sfhy .",[1],"icon-tips{background:url(http://images3.c-ctrip.com/train/wxapp/icon-tips.png) no-repeat;background-size:cover;height:",[0,130],";left:50%;margin-left:",[0,-65],";position:absolute;top:",[0,-55],";width:",[0,130],"}\n.",[1],"pop-sfhy .",[1],"tit{font-size:",[0,44],";text-align:center}\n.",[1],"pop-sfhy .",[1],"txt{color:#666;font-size:",[0,30],";line-height:",[0,46],";margin:",[0,24]," 0 ",[0,50],"}\n.",[1],"pop-sfhy .",[1],"btn-ok{background:#19a0f0;color:#fff;font-size:",[0,32],";height:",[0,80],";line-height:",[0,80],";padding:0}\n.",[1],"pop-sfhy .",[1],"btn-ok::after{border:0}\n.",[1],"pop-sfhy .",[1],"btn-ok_hover::after{background:rgba(0,0,0,.1)}\n.",[1],"error{align-items:center;display:flex;flex-direction:column;padding:",[0,20],"}\n.",[1],"error__img{height:",[0,300],";width:",[0,300],"}\n.",[1],"error__msg{font-size:",[0,30],";text-align:center;width:",[0,600],"}\n",],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/webview/webview.wxss:1:2512)",{path:"./pages/train/webview/webview.wxss"});
}$gwx45_XC_49=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_49 || [];
function gz$gwx45_XC_49_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_49_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_49=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_49=true;
var x=['./pages/train/wechatVideoChannelAssist/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_49_1()
var bC8=_n('view')
_(r,bC8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_49";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_49();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/wechatVideoChannelAssist/index.wxml'] = [$gwx45_XC_49, './pages/train/wechatVideoChannelAssist/index.wxml'];else __wxAppCode__['pages/train/wechatVideoChannelAssist/index.wxml'] = $gwx45_XC_49( './pages/train/wechatVideoChannelAssist/index.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/wechatVideoChannelAssist/index.wxss'] = setCssToHead([],undefined,{path:"./pages/train/wechatVideoChannelAssist/index.wxss"});
}$gwx45_XC_50=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_50 || [];
function gz$gwx45_XC_50_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_50_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_50=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_50=true;
var x=['./pages/train/zhongzhuan/zhongzhuan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_50_1()
var xE8=_n('text')
_(r,xE8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_50";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_50();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/zhongzhuan/zhongzhuan.wxml'] = [$gwx45_XC_50, './pages/train/zhongzhuan/zhongzhuan.wxml'];else __wxAppCode__['pages/train/zhongzhuan/zhongzhuan.wxml'] = $gwx45_XC_50( './pages/train/zhongzhuan/zhongzhuan.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/zhongzhuan/zhongzhuan.wxss'] = setCssToHead([],undefined,{path:"./pages/train/zhongzhuan/zhongzhuan.wxss"});
}$gwx45_XC_51=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_51 || [];
function gz$gwx45_XC_51_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_51_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_51=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_51=true;
var x=['./pages/train/booking/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_51_1()
var fG8=e_[x[0]].i
_ai(fG8,x[1],e_,x[0],1,1)
var cH8=_v()
_(r,cH8)
var hI8=_oz(z,0,e,s,gg)
var oJ8=_gd(x[0],hI8,e_,d_)
if(oJ8){
var cK8={}
var cur_globalf=gg.f
cH8.wxXCkey=3
oJ8(cK8,cK8,cH8,gg)
gg.f=cur_globalf
}
else _w(hI8,x[0],2,14)
fG8.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_51";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_51();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/booking/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_51, './pages/train/booking/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/booking/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_51( './pages/train/booking/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/booking/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/booking/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/booking/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_52=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_52 || [];
function gz$gwx45_XC_52_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_52_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_52=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_52=true;
var x=['./pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_52_1()
var lM8=e_[x[0]].i
_ai(lM8,x[1],e_,x[0],1,1)
var aN8=_v()
_(r,aN8)
var tO8=_oz(z,0,e,s,gg)
var eP8=_gd(x[0],tO8,e_,d_)
if(eP8){
var bQ8={}
var cur_globalf=gg.f
aN8.wxXCkey=3
eP8(bQ8,bQ8,aN8,gg)
gg.f=cur_globalf
}
else _w(tO8,x[0],2,14)
lM8.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_52";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_52();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_52, './pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_52( './pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/bupiaolist/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_53=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_53 || [];
function gz$gwx45_XC_53_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_53_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_53=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_53=true;
var x=['./pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_53_1()
var xS8=e_[x[0]].i
_ai(xS8,x[1],e_,x[0],1,1)
var oT8=_v()
_(r,oT8)
var fU8=_oz(z,0,e,s,gg)
var cV8=_gd(x[0],fU8,e_,d_)
if(cV8){
var hW8={}
var cur_globalf=gg.f
oT8.wxXCkey=3
cV8(hW8,hW8,oT8,gg)
gg.f=cur_globalf
}
else _w(fU8,x[0],2,14)
xS8.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_53";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_53();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_53, './pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_53( './pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/cancelrob/unlimitQRCode/unlimitQRCode.wxss"});
}$gwx45_XC_54=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx45_XC_54 || [];
function gz$gwx45_XC_54_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1)return __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1
__WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'unlimitQRCode'])
})(__WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1);return __WXML_GLOBAL__.ops_cached.$gwx45_XC_54_1
}
__WXML_GLOBAL__.ops_set.$gwx45_XC_54=z;
__WXML_GLOBAL__.ops_init.$gwx45_XC_54=true;
var x=['./pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml','../../common/components/unlimitQRCode/unlimitQRCode.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx45_XC_54_1()
var cY8=e_[x[0]].i
_ai(cY8,x[1],e_,x[0],1,1)
var oZ8=_v()
_(r,oZ8)
var l18=_oz(z,0,e,s,gg)
var a28=_gd(x[0],l18,e_,d_)
if(a28){
var t38={}
var cur_globalf=gg.f
oZ8.wxXCkey=3
a28(t38,t38,oZ8,gg)
gg.f=cur_globalf
}
else _w(l18,x[0],2,14)
cY8.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
outerGlobal.__wxml_comp_version__=0.02
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx45_XC_54";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx45_XC_54();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml'] = [$gwx45_XC_54, './pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml'];else __wxAppCode__['pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml'] = $gwx45_XC_54( './pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxml' );
	
var noCss=typeof __vd_version_info__!=='undefined'&&__vd_version_info__.noCss===true;if(!noCss){__wxAppCode__['pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxss'] = setCssToHead([[2,"./pages/train/common/components/unlimitQRCode/unlimitQRCode.wxss"],],"Some selectors are not allowed in component wxss, including tag name selectors, ID selectors, and attribute selectors.(./pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxss:1:142)",{path:"./pages/train/chenggong/unlimitQRCode/unlimitQRCode.wxss"});
}