var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/actor/detail/index.json'] = {"navigationStyle":"custom","navigationBarTitleText":"影人详情","usingComponents":{}};
		__wxAppCode__['pages/actor/introduction/index.json'] = {"navigationBarTitleText":"影人资料","usingComponents":{}};
		__wxAppCode__['pages/actor/photo/index.json'] = {"enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/actor/works/index.json'] = {"navigationBarTitleText":"生涯作品","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/actor/detail/index.wxml"]=["./footer.wxml","./pages/movie/_floor-disclaimer.wxml",];__WXML_DEP__["./pages/actor/introduction/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/actor/photo/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/actor/works/index.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx33=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33 || [];
__WXML_GLOBAL__.ops_set.$gwx33=z;
__WXML_GLOBAL__.ops_init.$gwx33=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx33();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/actor/scripts/actor.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var n=1;n<arguments.length;n++){var e=arguments[n];for(var r in e)Object.prototype.hasOwnProperty.call(e,r)&&(t[r]=e[r])}return t},n=getApp(),e={getInformation:function(e,r){return n.request().get(e).query(t({},r,{channelId:n.channelId})).host("api").end().then((function(t){return t.body.data}))}};module.exports=e}();
},{isPage:false,isComponent:false,currentFile:'pages/actor/scripts/actor.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/actor/static/_labelName.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";module.exports={INTRO_LABEL:{userData:{birthday:"出生日期",birthplace:"出生地",titles:"身份",sexy:"性别",nationality:"国籍",nation:"民族",bloodType:"血型",height:"身高",constellation:"星座",graduateSchool:"毕业院校",fansName:"粉丝名称",company:"经纪公司"},showLifeInfo:{movieItems:"影视",showItems:"综艺",musicItems:"音乐"},lifeAndEffects:{life:"个人生活",effects:"社会影响",subTitle:{experienceItems:"成长经历",feelingItems:"感情生活",charityItems:"慈善活动",endorsementItems:"代言活动",prestigeItems:"社会荣誉"}},triQuoEva:{userTrivia:"趣闻花絮",userQuotes:"个人语录",userEvaluation:"人物评价"}},DETAIL_LABEL:{birthplace:"出生地",sexy:"性别",nationality:"国籍",nation:"民族",height:"身高",constellation:"星座",bloodType:"血型"},PAGE_SIZE:160,ASSOCIATE_BG:"https://p0.meituan.net/scarlett/e9ebeb2909a8fdb4812b82fc8945da511956.png"}}();
},{isPage:false,isComponent:false,currentFile:'pages/actor/static/_labelName.js'});$gwx33_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_0 || [];
function gz$gwx33_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScrollView'])
Z([3,'content-container'])
Z([1,true])
Z([[2,'>'],[[6],[[7],[3,'firstPerformanceList']],[3,'length']],[1,0]])
Z([3,'performance-container scroll-view-stats'])
Z([[8],'custom',[[9],[[8],'celebrity_id',[[7],[3,'actorId']]],[[8],'role',[1,'']]]])
Z([3,'b_movie_1ks5kxpt_mv'])
Z([[2,'>'],[[6],[[7],[3,'firstPerformanceList']],[3,'length']],[1,1]])
Z([[7],[3,'firstPerformanceList']])
Z([[6],[[7],[3,'item']],[3,'role']])
Z([3,'onPerformanceTap'])
Z(z[9])
Z([[6],[[7],[3,'item']],[3,'roleDesc']])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([a,[3,'width: '],[[2,'/'],[1,100],[[2,'?:'],[[2,'>'],[[6],[[7],[3,'secondPerformanceList']],[3,'length']],[[6],[[7],[3,'firstPerformanceList']],[3,'length']]],[1,3],[[6],[[7],[3,'firstPerformanceList']],[3,'length']]]],[3,'%']])
Z([[6],[[7],[3,'item']],[3,'bottomDesc']])
Z(z[13])
Z(z[10])
Z([3,'single-performance'])
Z([[6],[[6],[[7],[3,'firstPerformanceList']],[1,0]],[3,'role']])
Z([[6],[[6],[[7],[3,'firstPerformanceList']],[1,0]],[3,'roleDesc']])
Z([[6],[[6],[[7],[3,'firstPerformanceList']],[1,0]],[3,'url']])
Z([a,[3,'justify-content: '],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'secondPerformanceList']],[3,'length']],[1,0]],[1,'space-between'],[1,'']]])
Z([[6],[[6],[[7],[3,'firstPerformanceList']],[1,0]],[3,'bottomDesc']])
Z(z[21])
Z([[2,'>'],[[6],[[7],[3,'secondPerformanceList']],[3,'length']],[1,0]])
Z([[2,'>'],[[6],[[7],[3,'secondPerformanceList']],[3,'length']],[1,1]])
Z([[7],[3,'secondPerformanceList']])
Z(z[9])
Z(z[10])
Z(z[9])
Z(z[12])
Z(z[13])
Z([a,z[14][1],z[14][2],z[14][3]])
Z(z[15])
Z(z[13])
Z(z[10])
Z(z[18])
Z([[6],[[6],[[7],[3,'secondPerformanceList']],[1,0]],[3,'role']])
Z([[6],[[6],[[7],[3,'secondPerformanceList']],[1,0]],[3,'roleDesc']])
Z([[6],[[6],[[7],[3,'secondPerformanceList']],[1,0]],[3,'url']])
Z([[6],[[6],[[7],[3,'secondPerformanceList']],[1,0]],[3,'bottomDesc']])
Z(z[40])
Z([[2,'&&'],[[7],[3,'recentMovies']],[[2,'>'],[[6],[[7],[3,'recentMovies']],[3,'length']],[1,0]]])
Z([3,'works'])
Z([[7],[3,'recentMovies']])
Z([3,'id'])
Z([[2,'||'],[[7],[3,'showAllWorksMovie']],[[2,'&&'],[[2,'!'],[[7],[3,'showAllWorksMovie']]],[[2,'||'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'index']],[1,1]]]]])
Z([3,'onTapNavi'])
Z([3,'scroll-view-stats item'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'b_movie_87wvn0uw_mc'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'movieId',[[6],[[7],[3,'item']],[3,'id']]]])
Z([3,'b_movie_87wvn0uw_mv'])
Z([[2,'+'],[1,'work-movie'],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'textList']])
Z([[2,'>'],[[6],[[7],[3,'recentMovies']],[3,'length']],[1,2]])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'quantity']],[3,'wbFollowerNumStr']],[[6],[[7],[3,'quantity']],[3,'worksNumStr']]],[[6],[[7],[3,'quantity']],[3,'discussNumStrs']]])
Z([3,'influence-container'])
Z([[6],[[7],[3,'quantity']],[3,'wbFollowerNumStr']])
Z([[6],[[7],[3,'quantity']],[3,'worksNumStr']])
Z([[2,'&&'],[[6],[[7],[3,'quantity']],[3,'discussNumStr']],[[2,'!='],[[6],[[7],[3,'quantity']],[3,'discussNumStr']],[1,'0']]])
Z([3,'more-container'])
Z([[2,'||'],[[2,'||'],[[6],[[7],[3,'userData']],[3,'birthday']],[[6],[[7],[3,'userData']],[3,'desc']]],[[6],[[6],[[7],[3,'userData']],[3,'otherDesc']],[3,'length']]])
Z([[6],[[7],[3,'userData']],[3,'birthday']])
Z([[2,'&&'],[[7],[3,'moviesTotal']],[[2,'>'],[[7],[3,'moviesTotal']],[1,0]]])
Z([[7],[3,'movies']])
Z([3,'index'])
Z(z[48])
Z([3,'work-types work-item scroll-view-stats'])
Z([a,z[50][1],z[50][2]])
Z([3,'b_movie_6c06mj46_mc'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'movieId',[[6],[[7],[3,'movie']],[3,'id']]]])
Z([3,'b_movie_6c06mj46_mv'])
Z([[2,'+'],[1,'works'],[[7],[3,'index']]])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([[2,'&&'],[[7],[3,'photos']],[[6],[[7],[3,'photos']],[3,'length']]])
Z([[2,'&&'],[[7],[3,'aboutUsers']],[[2,'>'],[[6],[[7],[3,'aboutUsers']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'userData']],[[7],[3,'movies']]])
Z([[8],'jumpUrl',[[7],[3,'jumpUrl']]])
Z([3,'floorDisclaimer'])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_0=true;
var x=['./pages/actor/detail/index.wxml','../../movie/_floor-disclaimer.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_0_1()
var oB=e_[x[0]].i
var xC=e_[x[0]].j
_ai(oB,x[1],e_,x[0],1,1)
var oD=_mz(z,'scroll-view',['bindscroll',0,'class',1,'scrollY',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,3,e,s,gg)){fE.wxVkey=1
var cI=_mz(z,'view',['class',4,'data-val_lab',1,'data-view_bid',2],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,7,e,s,gg)){oJ.wxVkey=1
var aL=_v()
_(oJ,aL)
var tM=function(bO,eN,oP,gg){
var oR=_mz(z,'view',['catchtap',10,'data-role',1,'data-title',2,'data-url',3,'style',4],[],bO,eN,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,15,bO,eN,gg)){fS.wxVkey=1
var cT=_v()
_(fS,cT)
if(_oz(z,16,bO,eN,gg)){cT.wxVkey=1
}
cT.wxXCkey=1
}
fS.wxXCkey=1
_(oP,oR)
return oP
}
aL.wxXCkey=2
_2z(z,8,tM,e,s,gg,aL,'item','index','{{ item.role }}')
}
else{oJ.wxVkey=2
var hU=_mz(z,'view',['catchtap',17,'class',1,'data-role',2,'data-title',3,'data-url',4,'style',5],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,23,e,s,gg)){oV.wxVkey=1
var cW=_v()
_(oV,cW)
if(_oz(z,24,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
}
oV.wxXCkey=1
_(oJ,hU)
}
var lK=_v()
_(cI,lK)
if(_oz(z,25,e,s,gg)){lK.wxVkey=1
var oX=_n('view')
var lY=_v()
_(oX,lY)
if(_oz(z,26,e,s,gg)){lY.wxVkey=1
var aZ=_v()
_(lY,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_mz(z,'view',['catchtap',29,'data-role',1,'data-title',2,'data-url',3,'style',4],[],b3,e2,gg)
var f7=_v()
_(o6,f7)
if(_oz(z,34,b3,e2,gg)){f7.wxVkey=1
var c8=_v()
_(f7,c8)
if(_oz(z,35,b3,e2,gg)){c8.wxVkey=1
}
c8.wxXCkey=1
}
f7.wxXCkey=1
_(o4,o6)
return o4
}
aZ.wxXCkey=2
_2z(z,27,t1,e,s,gg,aZ,'item','index','{{ item.role }}')
}
else{lY.wxVkey=2
var h9=_mz(z,'view',['catchtap',36,'class',1,'data-role',2,'data-title',3,'data-url',4],[],e,s,gg)
var o0=_v()
_(h9,o0)
if(_oz(z,41,e,s,gg)){o0.wxVkey=1
var cAB=_v()
_(o0,cAB)
if(_oz(z,42,e,s,gg)){cAB.wxVkey=1
}
cAB.wxXCkey=1
}
o0.wxXCkey=1
_(lY,h9)
}
lY.wxXCkey=1
_(lK,oX)
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(fE,cI)
}
var cF=_v()
_(oD,cF)
if(_oz(z,43,e,s,gg)){cF.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',44,e,s,gg)
var aDB=_v()
_(oBB,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_v()
_(oHB,oJB)
if(_oz(z,47,bGB,eFB,gg)){oJB.wxVkey=1
var fKB=_mz(z,'view',['bindtap',48,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'data-view_key',6],[],bGB,eFB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,55,bGB,eFB,gg)){cLB.wxVkey=1
}
cLB.wxXCkey=1
_(oJB,fKB)
}
oJB.wxXCkey=1
return oHB
}
aDB.wxXCkey=2
_2z(z,45,tEB,e,s,gg,aDB,'item','index','id')
var lCB=_v()
_(oBB,lCB)
if(_oz(z,56,e,s,gg)){lCB.wxVkey=1
}
lCB.wxXCkey=1
_(cF,oBB)
}
var hG=_v()
_(oD,hG)
if(_oz(z,57,e,s,gg)){hG.wxVkey=1
var hMB=_n('view')
_rz(z,hMB,'class',58,e,s,gg)
var oNB=_v()
_(hMB,oNB)
if(_oz(z,59,e,s,gg)){oNB.wxVkey=1
}
var cOB=_v()
_(hMB,cOB)
if(_oz(z,60,e,s,gg)){cOB.wxVkey=1
}
var oPB=_v()
_(hMB,oPB)
if(_oz(z,61,e,s,gg)){oPB.wxVkey=1
}
oNB.wxXCkey=1
cOB.wxXCkey=1
oPB.wxXCkey=1
_(hG,hMB)
}
var lQB=_n('view')
_rz(z,lQB,'class',62,e,s,gg)
var aRB=_v()
_(lQB,aRB)
if(_oz(z,63,e,s,gg)){aRB.wxVkey=1
var oVB=_v()
_(aRB,oVB)
if(_oz(z,64,e,s,gg)){oVB.wxVkey=1
}
oVB.wxXCkey=1
}
var tSB=_v()
_(lQB,tSB)
if(_oz(z,65,e,s,gg)){tSB.wxVkey=1
var xWB=_v()
_(tSB,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_mz(z,'view',['bindtap',68,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5,'data-view_key',6],[],cZB,fYB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,75,cZB,fYB,gg)){o4B.wxVkey=1
}
o4B.wxXCkey=1
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=2
_2z(z,66,oXB,e,s,gg,xWB,'item','index','index')
}
var eTB=_v()
_(lQB,eTB)
if(_oz(z,76,e,s,gg)){eTB.wxVkey=1
}
var bUB=_v()
_(lQB,bUB)
if(_oz(z,77,e,s,gg)){bUB.wxVkey=1
}
aRB.wxXCkey=1
tSB.wxXCkey=1
eTB.wxXCkey=1
bUB.wxXCkey=1
_(oD,lQB)
var oH=_v()
_(oD,oH)
if(_oz(z,78,e,s,gg)){oH.wxVkey=1
var l5B=_v()
_(oH,l5B)
var a6B=_oz(z,80,e,s,gg)
var t7B=_gd(x[0],a6B,e_,d_)
if(t7B){
var e8B=_1z(z,79,e,s,gg) || {}
var cur_globalf=gg.f
l5B.wxXCkey=3
t7B(e8B,e8B,l5B,gg)
gg.f=cur_globalf
}
else _w(a6B,x[0],1,11152)
}
fE.wxXCkey=1
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
_(r,oD)
_ic(x[2],e_,x[0],e,s,r,gg);
oB.pop()
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/actor/detail/index.wxml'] = [$gwx33_XC_0, './pages/actor/detail/index.wxml'];else __wxAppCode__['pages/actor/detail/index.wxml'] = $gwx33_XC_0( './pages/actor/detail/index.wxml' );
	;__wxRoute = "pages/actor/detail/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/actor/detail/index.js";define("pages/actor/detail/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t},r=require("../../../scripts/utils"),i=(t=r)&&t.__esModule?t:{default:t},a=require("../static/_labelName"),o=require("../scripts/actor"),n=getApp();n.MoviePage({val_cid:"c_movie_3m8dynd4",data:{jumpUrl:"/pages/webview/webview?url=https%3A%2F%2Fm.maoyan.com%2Fterms%2Fterms%3Fid%3Dprivacy_1629962927685&noShare=true",firstPerformanceList:[],secondPerformanceList:[]},onLoad:function(t){this.actorId=t.actorId,this.setData({actorId:this.actorId}),this.compatible(),this.getActorInfo(),this.getActorAllMovies(),this.getAssociateUsers(),this.refreshQuantity(),this.getPerformanceInfo(),this.refreshRecentMovies(),this.getActorPhotos(),this.refreshNaviOpacity=i.default.debounce(this.refreshNaviOpacity,20)},onShow:function(){this.startInterval()},onHide:function(){this.stopInterval()},onUnload:function(){this.stopInterval()},onShareAppMessage:function(){var t=this.data.userData,e={path:i.default.forwardShareURL(),title:t.cnm};return this.stats("b_movie_fr9w0o8n_mc"),e},compatible:function(){var t=n.systemInfoSync(),e=t.windowWidth/750;this.setData({switchBarFixedTop:t.statusBarHeight/e})},startInterval:function(){var t=this;this.timer=setInterval((function(){t.refreshQuantity(),t.refreshRecentMovies()}),8e3)},stopInterval:function(){this.timer&&(clearInterval(this.timer),this.timer=null)},refreshNaviOpacity:function(t,e){this.setData({showColorNavi:t,naviOpacity:e})},onScrollView:function(t){var e=t.detail.scrollTop;!this.headerImageHeight&&n.$systemInfo&&(this.headerImageHeight=n.$systemInfo.screenWidth/750*502);var r=e>this.headerImageHeight,i=Math.min(3*(e/this.headerImageHeight-1),1);r===this.data.showColorNavi&&i===this.data.naviOpacity||this.refreshNaviOpacity(r,i)},getActorInfo:function(){var t=this;this.loading(!0),(0,o.getInformation)("/mmdb/v6/celebrity/"+this.actorId+".json").then((function(e){if(t.loading(!1),e.titles=(e.titleList||[]).join(" "),e.bgImg=n.img(e.bgImg,{l:1,e:0,c:0,w:750}),e.avatar=n.img(e.avatar,232,320),!e.desc){var r=[];for(var i in a.DETAIL_LABEL)e[i]&&r.push({key:i,label:a.DETAIL_LABEL[i],value:e[i]});e.otherDesc=r}t.setData({userData:e})})).catch((function(e){t.loading(!1),t.reportError(e)}))},getImageInfo:function(t){var e=750/t.detail.width*t.detail.height;this.setData({imgHeight:e})},refreshQuantity:function(){var t=this;(0,o.getInformation)("/mmdb/celebrity/"+this.actorId+"/quantity.json").then((function(e){var r=e;r.wbFollowerNumStr=i.default.num(r.wbFollowerNum),r.discussNumStr=i.default.num(r.discussNum),r.worksNumStr=i.default.num(r.worksNum),r.discussNumStr+=r.discussNum&&r.discussNum<1e4?"次":"",t.setData({quantity:r})})).catch((function(e){t.reportError(e)}))},getPerformanceInfo:function(){var t=this;(0,o.getInformation)("/mmdb/celebrity/"+this.actorId+"/work/performance.json").then((function(r){if(r&&r.length>0){var i=[],a=[];r[0].worksPerformances=r[0].worksPerformances.slice(0,3);var o=!0,n=!1,s=void 0;try{for(var c,h=r[0].worksPerformances[Symbol.iterator]();!(o=(c=h.next()).done);o=!0){var l=c.value;i.push(e({},l,{type:r[0].type}))}}catch(t){n=!0,s=t}finally{try{!o&&h.return&&h.return()}finally{if(n)throw s}}if(r[1])if(r[1].worksPerformances=r[1].worksPerformances.slice(0,3),i.length+r[1].worksPerformances.length>3){var f=!0,u=!1,m=void 0;try{for(var v,d=r[1].worksPerformances[Symbol.iterator]();!(f=(v=d.next()).done);f=!0){var g=v.value;a.push(e({},g,{type:r[1].type}))}}catch(t){u=!0,m=t}finally{try{!f&&d.return&&d.return()}finally{if(u)throw m}}}else{var p=!0,y=!1,I=void 0;try{for(var w,b=r[1].worksPerformances[Symbol.iterator]();!(p=(w=b.next()).done);p=!0){var k=w.value;i.push(e({},k,{type:r[1].type}))}}catch(t){y=!0,I=t}finally{try{!p&&b.return&&b.return()}finally{if(y)throw I}}}t.setData({firstPerformanceList:i,secondPerformanceList:a},(function(){return t.viewReport()}))}})).catch((function(e){t.reportError(e)}))},refreshRecentMovies:function(){var t=this;(0,o.getInformation)("/mmdb/celebrity/"+this.actorId+"/v3/recentMovies.json").then((function(e){var r=e;r.forEach((function(t){t.avatar=n.img(t.avatar,88,118),t.desc&&(t.textList=t.desc.split(/{.*?}/),t.highlightTextList=(t.desc.match(/{.*?}/g)||[]).map((function(t){return t.replace(/[{}]/g,"")})))})),t.setData({recentMovies:r},(function(){return t.viewReport()}))})).catch((function(e){t.reportError(e)}))},getActorAllMovies:function(){var t=this;(0,o.getInformation)("/mmdb/celebrity/"+this.actorId+"/rank/movies.json",{limit:20}).then((function(e){var r=e&&e.movies?e.movies:[],i=e&&e.paging?e.paging.total:0,a="";r.forEach((function(t){a===t.title?t.title="":a=t.title,t.avatar=n.img(t.avatar,{w:170,h:236})})),t.setData({movies:r,moviesTotal:i})})).catch((function(e){t.reportError(e)}))},getAssociateUsers:function(){var t=this;(0,o.getInformation)("/mmdb/celebrity/"+this.actorId+"/relationship.json").then((function(e){var r=e&&e.relations?e.relations:[];(r=r.slice(0,4)).forEach((function(t){t.avatar=n.img(t.avatar||a.ASSOCIATE_BG,156,216)})),t.setData({aboutUsers:r})})).catch((function(e){t.reportError(e)}))},getActorPhotos:function(){var t=this;(0,o.getInformation)("/mmdb/v7/celebrity/"+this.actorId+"/photos.json").then((function(e){var r=e.photos||[],i=n.$systemInfo?n.$systemInfo.pixelRatio:2,a=parseInt(96*i,10),o=parseInt(72.5*i,10);r.forEach((function(t){t.tlink=n.img(t.olink,{w:192,h:145,c:0}),t.tlink.indexOf("@")>=0&&(t.tlink=t.tlink.replace("@","@1sc%7C")+"|0_0_"+a+"_"+o+"a")})),t.setData({photos:r})})).catch((function(e){t.reportError(e)}))},triggerAllWorksMovie:function(){var t=this;this.stats("b_movie_o9h1lnx5_mc",{custom:{fold:!this.data.showAllWorksMovie}}),this.setData({showAllWorksMovie:!this.data.showAllWorksMovie},(function(){return t.viewReport()}))},previewImage:function(t){var e=t.currentTarget.dataset.index,r=this.data.photos.map((function(t){return n.img(t.olink)}));wx.previewImage({urls:r,current:r[e]})},backPage:function(){var t=getCurrentPages().length>1?-1:"/pages/movie/index";n.goto(t)},onPerformanceTap:function(t){var e=t.currentTarget.dataset,r=e.url,i=e.title,a=e.role;if(r){this.stats("b_movie_1ks5kxpt_mc",{title:i,custom:{celebrity_id:this.actorId,role:a}});var o=r+(r.includes("?")?"&":"?")+"channelId=70001";n.goto(o)}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/actor/detail/index.js'});require("pages/actor/detail/index.js");$gwx33_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_1 || [];
function gz$gwx33_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'userData']])
Z([[6],[[7],[3,'label']],[3,'userData']])
Z([3,'index'])
Z([[2,'&&'],[[7],[3,'item']],[[6],[[7],[3,'userData']],[[7],[3,'index']]]])
Z([[2,'==='],[[7],[3,'index']],[1,'height']])
Z([[7],[3,'showLifeInfo']])
Z([[7],[3,'lifeInfo']])
Z(z[2])
Z([[2,'&&'],[[6],[[6],[[7],[3,'label']],[3,'showLifeInfo']],[[7],[3,'index']]],[[2,'>'],[[6],[[7],[3,'item']],[3,'length']],[1,0]]])
Z([[7],[3,'lifeAndEffects']])
Z(z[2])
Z([[6],[[7],[3,'item']],[3,'isShow']])
Z([3,'subIndex'])
Z([3,'subItem'])
Z([[7],[3,'item']])
Z(z[12])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'subItem']],[[2,'>'],[[6],[[7],[3,'subItem']],[3,'length']],[1,0]]],[[6],[[6],[[6],[[7],[3,'label']],[3,'lifeAndEffects']],[3,'subTitle']],[[7],[3,'subIndex']]]])
Z([[7],[3,'triQuoEva']])
Z(z[2])
Z(z[11])
Z(z[12])
Z(z[13])
Z([[6],[[7],[3,'item']],[3,'items']])
Z(z[12])
Z([[6],[[7],[3,'subItem']],[3,'spokesman']])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_1=true;
var x=['./pages/actor/introduction/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_1_1()
var o0B=e_[x[0]].j
var xAC=_v()
_(r,xAC)
if(_oz(z,0,e,s,gg)){xAC.wxVkey=1
var fCC=_v()
_(xAC,fCC)
var cDC=function(oFC,hEC,cGC,gg){
var lIC=_v()
_(cGC,lIC)
if(_oz(z,3,oFC,hEC,gg)){lIC.wxVkey=1
var aJC=_v()
_(lIC,aJC)
if(_oz(z,4,oFC,hEC,gg)){aJC.wxVkey=1
}
aJC.wxXCkey=1
}
lIC.wxXCkey=1
return cGC
}
fCC.wxXCkey=2
_2z(z,1,cDC,e,s,gg,fCC,'item','index','index')
}
var oBC=_v()
_(r,oBC)
if(_oz(z,5,e,s,gg)){oBC.wxVkey=1
var tKC=_v()
_(oBC,tKC)
var eLC=function(oNC,bMC,xOC,gg){
var fQC=_v()
_(xOC,fQC)
if(_oz(z,8,oNC,bMC,gg)){fQC.wxVkey=1
}
fQC.wxXCkey=1
return xOC
}
tKC.wxXCkey=2
_2z(z,6,eLC,e,s,gg,tKC,'item','index','index')
}
var cRC=_v()
_(r,cRC)
var hSC=function(cUC,oTC,oVC,gg){
var aXC=_v()
_(oVC,aXC)
if(_oz(z,11,cUC,oTC,gg)){aXC.wxVkey=1
var tYC=_v()
_(aXC,tYC)
var eZC=function(o2C,b1C,x3C,gg){
var f5C=_v()
_(x3C,f5C)
if(_oz(z,16,o2C,b1C,gg)){f5C.wxVkey=1
}
f5C.wxXCkey=1
return x3C
}
tYC.wxXCkey=2
_2z(z,14,eZC,cUC,oTC,gg,tYC,'subItem','subIndex','subIndex')
}
aXC.wxXCkey=1
return oVC
}
cRC.wxXCkey=2
_2z(z,9,hSC,e,s,gg,cRC,'item','index','index')
var c6C=_v()
_(r,c6C)
var h7C=function(c9C,o8C,o0C,gg){
var aBD=_v()
_(o0C,aBD)
if(_oz(z,19,c9C,o8C,gg)){aBD.wxVkey=1
var tCD=_v()
_(aBD,tCD)
var eDD=function(oFD,bED,xGD,gg){
var fID=_v()
_(xGD,fID)
if(_oz(z,24,oFD,bED,gg)){fID.wxVkey=1
}
fID.wxXCkey=1
return xGD
}
tCD.wxXCkey=2
_2z(z,22,eDD,c9C,o8C,gg,tCD,'subItem','subIndex','subIndex')
}
aBD.wxXCkey=1
return o0C
}
c6C.wxXCkey=2
_2z(z,17,h7C,e,s,gg,c6C,'item','index','index')
_ic(x[1],e_,x[0],e,s,r,gg);
xAC.wxXCkey=1
oBC.wxXCkey=1
o0B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/actor/introduction/index.wxml'] = [$gwx33_XC_1, './pages/actor/introduction/index.wxml'];else __wxAppCode__['pages/actor/introduction/index.wxml'] = $gwx33_XC_1( './pages/actor/introduction/index.wxml' );
	;__wxRoute = "pages/actor/introduction/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/actor/introduction/index.js";define("pages/actor/introduction/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var i=arguments[e];for(var r in i)Object.prototype.hasOwnProperty.call(i,r)&&(t[r]=i[r])}return t},i=require("../../../scripts/utils"),r=(t=i)&&t.__esModule?t:{default:t},o=require("../static/_labelName"),a=require("../scripts/actor");getApp().MoviePage({val_cid:"c_movie_fdfqguyc",onLoad:function(t){this.actorId=t.actorId,this.initData()},data:{label:o.INTRO_LABEL,lifeAndEffects:{},triQuoEva:{}},onShareAppMessage:function(){var t=this.data.userData,e={path:r.default.forwardShareURL(),title:t.cnm+"的简介"};return this.stats("b_movie_e2z9x9nb_mc"),e},initData:function(){this.getUserInfo(),this.getLifeInfo(),this.getUserLife(),this.getUserTrivia(),this.getUserQuotes(),this.getUserEffects(),this.getUserEvaluation()},getUserInfo:function(){var t=this;(0,a.getInformation)("/mmdb/v6/celebrity/"+this.actorId+".json").then((function(e){e.titles=(e.titleList||[]).join(" "),t.setData({userData:e})})).catch((function(e){t.reportError(e)}))},getLifeInfo:function(){var t=this;(0,a.getInformation)("/mmdb/v2/celebrity/"+this.actorId+"/feature/yearbook.json").then((function(e){var i=e||{},r=i.movieItems,o=void 0===r?[]:r,a=i.showItems,n=void 0===a?[]:a;t.setData({lifeInfo:e,showLifeInfo:o.length||n.length})})).catch((function(e){t.reportError(e)}))},getUserLife:function(){var t=this;(0,a.getInformation)("/mmdb/v2/celebrity/"+this.actorId+"/feature/life.json").then((function(i){var r=t.data.lifeAndEffects,o=i||{},a=o.experienceItems,n=void 0===a?[]:a,s=o.freelingItems,f=void 0===s?[]:s,c=n.length||f.length;r.life=e({},i,{isShow:c}),t.setData({lifeAndEffects:r})})).catch((function(e){t.reportError(e)}))},getUserQuotes:function(){var t=this;(0,a.getInformation)("/mmdb/v2/celebrity/"+this.actorId+"/feature/quotes.json").then((function(i){var r=t.data.triQuoEva,o=(i||{}).items,a=(void 0===o?[]:o).length;r.userQuotes=e({},i,{isShow:a}),t.setData({triQuoEva:r})})).catch((function(e){t.reportError(e)}))},getUserEffects:function(){var t=this;(0,a.getInformation)("/mmdb/v2/celebrity/"+this.actorId+"/feature/effect.json").then((function(i){var r=t.data.lifeAndEffects,o=i||{},a=o.charityItems,n=void 0===a?[]:a,s=o.endorsementItems,f=void 0===s?[]:s,c=n.length||f.length;r.effects=e({},i,{isShow:c}),t.setData({lifeAndEffects:r})})).catch((function(e){t.reportError(e)}))},getUserEvaluation:function(){var t=this;(0,a.getInformation)("/mmdb/v2/celebrity/"+this.actorId+"/feature/evaluation.json").then((function(i){var r=t.data.triQuoEva,o=(i||{}).items,a=(void 0===o?[]:o).length;r.userEvaluation=e({},i,{isShow:a}),t.setData({triQuoEva:r})})).catch((function(e){t.reportError(e)}))},getUserTrivia:function(){var t=this;(0,a.getInformation)("/mmdb/v2/celebrity/"+this.actorId+"/feature/trivia.json").then((function(i){var r=t.data.triQuoEva,o=i.items,a=(void 0===o?[]:o).length;r.userTrivia=e({},i,{isShow:a}),t.setData({triQuoEva:r})})).catch((function(e){t.reportError(e)}))}})}();
},{isPage:true,isComponent:true,currentFile:'pages/actor/introduction/index.js'});require("pages/actor/introduction/index.js");$gwx33_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_2 || [];
function gz$gwx33_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onScrollView'])
Z([3,'loadMore'])
Z([3,'images-container'])
Z([1,true])
Z([[2,'||'],[[2,'!'],[[7],[3,'photos']]],[[2,'!'],[[6],[[7],[3,'photos']],[3,'length']]]])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_2=true;
var x=['./pages/actor/photo/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_2_1()
var hKD=e_[x[0]].j
var oLD=_mz(z,'scroll-view',['bindscroll',0,'bindscrolltolower',1,'class',1,'scrollY',2],[],e,s,gg)
var cMD=_v()
_(oLD,cMD)
if(_oz(z,4,e,s,gg)){cMD.wxVkey=1
}
cMD.wxXCkey=1
_(r,oLD)
_ic(x[1],e_,x[0],e,s,r,gg);
hKD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/actor/photo/index.wxml'] = [$gwx33_XC_2, './pages/actor/photo/index.wxml'];else __wxAppCode__['pages/actor/photo/index.wxml'] = $gwx33_XC_2( './pages/actor/photo/index.wxml' );
	;__wxRoute = "pages/actor/photo/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/actor/photo/index.js";define("pages/actor/photo/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,e=require("../../../scripts/utils"),i=(t=e)&&t.__esModule?t:{default:t},o=require("../static/_labelName"),s=require("../scripts/actor"),a=getApp();a.MoviePage({val_cid:"c_movie_5w2mvlfd",onLoad:function(t){this.options=t,t.actorId=t.userId,wx.setNavigationBarTitle({title:t.userName||"影人相册"}),this.loading(!0),this.getPhotos()},onPullDownRefresh:function(){this.getPhotos()},onShareAppMessage:function(){var t=this.options.userName,e=i.default.forwardShareURL(),o=t?t+"的相册":"影人相册";return this.stats("b_movie_9414mky5_mc"),{path:e,title:o}},getPhotos:function(){var t=this;(0,s.getInformation)("/mmdb/v7/celebrity/"+this.options.userId+"/photos.json",{type:0}).then((function(e){t.loading(!1),wx.stopPullDownRefresh(),t.photos=a.getPropSafely("photos",e,[]).map((function(t){return t.tlink=a.img(t.tlink,{c:0,w:100,h:100}),t.olink=t.olink.replace(/\/w\.h/,""),t.tlink=t.tlink.indexOf("@")>=0?t.tlink.replace("@","@1sc%7C"):t.tlink+"@1sc",t})),t.setPageData()})).catch((function(e){t.reportError(e)}))},setPageData:function(){var t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:0;if(this.photos){this.page=t;var e=(t+1)*o.PAGE_SIZE,i=this.photos.slice(0,Math.min(e,this.photos.length));this.setData({photos:i})}},imagePreview:function(t){var e=t.currentTarget.dataset.url;wx.previewImage({current:e,urls:this.photos.map((function(t){return t.olink}))})},loadMore:function(){this.page=this.page||0,this.photos&&(this.page+1)*o.PAGE_SIZE<this.photos.length&&this.setPageData(this.page+1)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/actor/photo/index.js'});require("pages/actor/photo/index.js");$gwx33_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx33_XC_3 || [];
function gz$gwx33_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'loadMore'])
Z([3,'page-container'])
Z([1,true])
Z([[2,'&&'],[[7],[3,'hotMovies']],[[2,'>'],[[6],[[7],[3,'hotMovies']],[3,'length']],[1,0]]])
Z([[2,'&&'],[[7],[3,'comingMovies']],[[2,'>'],[[6],[[7],[3,'comingMovies']],[3,'length']],[1,0]]])
Z([[7],[3,'comingMovies']])
Z([3,'id'])
Z([3,'onTapNavi'])
Z([3,'movie-detail-item scroll-view-stats'])
Z([a,[3,'/pages/movie/movie?movieId\x3d'],[[6],[[7],[3,'item']],[3,'id']]])
Z([3,'b_movie_9wiw5bex_mc'])
Z([[9],[[8],'index',[[7],[3,'index']]],[[8],'custom',[[9],[[8],'movieId',[[6],[[7],[3,'item']],[3,'id']]],[[8],'type',[1,'即将上映']]]]])
Z([3,'b_movie_9wiw5bex_mv'])
Z([[2,'=='],[[6],[[7],[3,'item']],[3,'showst']],[1,4]])
})(__WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx33_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx33_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx33_XC_3=true;
var x=['./pages/actor/works/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx33_XC_3_1()
var lOD=e_[x[0]].j
var aPD=_mz(z,'scroll-view',['bindscrolltolower',0,'class',1,'scrollY',1],[],e,s,gg)
var tQD=_v()
_(aPD,tQD)
if(_oz(z,3,e,s,gg)){tQD.wxVkey=1
}
var eRD=_v()
_(aPD,eRD)
if(_oz(z,4,e,s,gg)){eRD.wxVkey=1
var bSD=_v()
_(eRD,bSD)
var oTD=function(oVD,xUD,fWD,gg){
var hYD=_mz(z,'view',['bindtap',7,'class',1,'data-url',2,'data-val_bid',3,'data-val_lab',4,'data-view_bid',5],[],oVD,xUD,gg)
var oZD=_v()
_(hYD,oZD)
if(_oz(z,13,oVD,xUD,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
_(fWD,hYD)
return fWD
}
bSD.wxXCkey=2
_2z(z,5,oTD,e,s,gg,bSD,'item','index','id')
}
tQD.wxXCkey=1
eRD.wxXCkey=1
_(r,aPD)
_ic(x[1],e_,x[0],e,s,r,gg);
lOD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx33_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx33_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/actor/works/index.wxml'] = [$gwx33_XC_3, './pages/actor/works/index.wxml'];else __wxAppCode__['pages/actor/works/index.wxml'] = $gwx33_XC_3( './pages/actor/works/index.wxml' );
	;__wxRoute = "pages/actor/works/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/actor/works/index.js";define("pages/actor/works/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t,i=Object.assign||function(t){for(var i=1;i<arguments.length;i++){var e=arguments[i];for(var o in e)Object.prototype.hasOwnProperty.call(e,o)&&(t[o]=e[o])}return t},e=require("../../../scripts/utils"),o=(t=e)&&t.__esModule?t:{default:t},a=require("../scripts/actor"),r=getApp();r.MoviePage({val_cid:"c_movie_7a09zopf",onLoad:function(t){this.opts=t,this.hasMore=!0,this.isloading=!1,this.getPageData(),this.refreshRecentMovies()},onShareAppMessage:function(){var t=this.opts.userName,i=o.default.forwardShareURL(),e=t+"的生涯作品";return this.stats("b_movie_z6mwrd22_mc"),{path:i,title:e}},getPageData:function(){var t=this;this.hasMore&&!this.isloading&&(this.isloading=!0,this.loading(!0),(0,a.getInformation)("/mmdb/celebrity/"+this.opts.actorId+"/rank/movies.json",{offset:this.offset||0,limit:20}).then((function(i){var e=i.paging,o=e.offset,a=void 0===o?0:o,r=e.limit,s=void 0===r?20:r,n=e.hasMore,c=void 0!==n&&n,h=i.movies,f=void 0===h?[]:h;t.hasMore=c,t.offset=a+s,t.setData({allMovies:t.transformMovie(f)}),t.loading(!1),t.isloading=!1})).catch((function(i){t.reportError(i),t.loading(!1)})))},refreshRecentMovies:function(){var t=this;(0,a.getInformation)("/mmdb/celebrity/"+this.opts.actorId+"/rank/recentMovies.json").then((function(e){var o=e;t.transImageUrl(o.hotMovies,"img"),t.transImageUrl(o.comingMovies,"img"),t.setData(i({},o))})).catch((function(i){t.reportError(i)}))},transformMovie:function(t){var i=this.res||{};for(var e in t.forEach((function(t){t.sc=t.sc?Number(t.sc).toFixed(1):"",i[t.title]||(i[t.title]=[]),t.avatar=r.img(t.avatar,{w:340,h:472}),i[t.title].push(t)})),this.res=i,t=[],i)t.push({title:e,data:i[e]});return t.filter((function(t){return t.data&&t.data.length>0}))},transImageUrl:function(t,i){t&&t.forEach((function(t){t[i]=r.img(t[i],132,188)}))},loadMore:function(){this.getPageData()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/actor/works/index.js'});require("pages/actor/works/index.js");