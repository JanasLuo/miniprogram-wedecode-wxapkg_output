var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['pages/vmall/activity/order-detail.json'] = {"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/vmall/index.json'] = {"navigationBarTitleText":"喵币商城","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/vmall/pre-order.json'] = {"navigationBarTitleText":"提交订单","usingComponents":{}};
		__wxAppCode__['pages/vmall/product-detail.json'] = {"navigationBarTitleText":"商品详情","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/vmall/vcoin/index.json'] = {"navigationBarTitleText":"收支明细","usingComponents":{}};
		__wxAppCode__['pages/vmall/vcoin/miao-coin-rules.json'] = {"navigationBarTitleText":"喵币规则","usingComponents":{}};
		__wxAppCode__['pages/vmall/vorder/order-detail.json'] = {"navigationBarTitleText":"订单详情","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/vmall/vorder/order-list.json'] = {"navigationBarTitleText":"我的订单","enablePullDownRefresh":true,"usingComponents":{}};
		__wxAppCode__['pages/vmall/vorder/transport.json'] = {"navigationBarTitleText":"物流信息","usingComponents":{}};
	;var __WXML_DEP__=__WXML_DEP__||{};__WXML_DEP__["./pages/vmall/activity/order-detail.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/vmall/index.wxml"]=["./footer.wxml","./tpl/ad-banner.wxml","./tpl/vmall-shop-item.wxml",];__WXML_DEP__["./pages/vmall/pre-order.wxml"]=["./footer.wxml","./pages/vmall/tpl/order-item.wxml",];__WXML_DEP__["./pages/vmall/product-detail.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/vmall/vcoin/index.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/vmall/vcoin/miao-coin-rules.wxml"]=["./footer.wxml",];__WXML_DEP__["./pages/vmall/vorder/order-detail.wxml"]=["./footer.wxml","./pages/vmall/tpl/order-item.wxml",];__WXML_DEP__["./pages/vmall/vorder/order-list.wxml"]=["./footer.wxml","./pages/vmall/tpl/order-item.wxml",];__WXML_DEP__["./pages/vmall/vorder/transport.wxml"]=["./footer.wxml",];/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx22=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22 || [];
function gz$gwx22_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_1)return __WXML_GLOBAL__.ops_cached.$gwx22_1
__WXML_GLOBAL__.ops_cached.$gwx22_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'orderItem'])
Z([3,'onTapDetail'])
Z([3,'order-item scroll-view-stats'])
Z([[7],[3,'bid_data']])
Z([[7],[3,'bid_val_lab']])
Z([[7],[3,'gotoDetail']])
Z([[7],[3,'orderId']])
Z([[7],[3,'mv_bid']])
Z([[7],[3,'vorderId']])
Z(z[4])
Z(z[8])
Z([[2,'!'],[[7],[3,'hideOrderHeader']]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_1);return __WXML_GLOBAL__.ops_cached.$gwx22_1
}
__WXML_GLOBAL__.ops_set.$gwx22=z;
__WXML_GLOBAL__.ops_init.$gwx22=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=['./pages/vmall/tpl/order-item.wxml'];d_[x[0]]={}
d_[x[0]]["orderItem"]=function(e,s,r,gg){
var z=gz$gwx22_1()
var b=x[0]+':orderItem'
r.wxVkey=b
gg.f=$gdc(f_["./pages/vmall/tpl/order-item.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bindtap',1,'class',1,'data-bid-data',2,'data-bid-val-lab',3,'data-goto-detail',4,'data-order-id',5,'data-view_bid',6,'data-view_key',7,'data-view_lab',8,'data-vorder-id',9],[],e,s,gg)
var xC=_v()
_(oB,xC)
if(_oz(z,11,e,s,gg)){xC.wxVkey=1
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
var m0=function(e,s,r,gg){
var z=gz$gwx22_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx22();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/tpl/order-item.wxml'] = [$gwx22, './pages/vmall/tpl/order-item.wxml'];else __wxAppCode__['pages/vmall/tpl/order-item.wxml'] = $gwx22( './pages/vmall/tpl/order-item.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/vmall/tpl/order-item.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=require("../../../scripts/tpl"),e=getApp();module.exports=t.extends({key:"orderItem",data:{},bindEvent:function(){this.page.onTapDetail=this.onTapDetail.bind(this),this.page.onErrorImage=this.onErrorImage},onTapDetail:function(t){var a=t.currentTarget.dataset,r=a.vorderId,i=a.gotoDetail,o=a.bidData,d=a.orderId,n=void 0===d?{}:d,s=a.bidValLab;o&&!s?this.page.stats(o):o&&s&&this.page.stats(o,s);var l=n.skuId,u=void 0===l?"":l,g=n.parentId,p=void 0===g?"":g,c=n.skuType,v=u;1==(void 0===c?"":c)&&(v=p);var I="";"gotoOrderDetail"===i?(I="/pages/vmall/vorder/order-detail?vorderId="+r,e.goto(I)):"gotoProductDetail"===i&&(I="/pages/vmall/product-detail?dealId="+v,e.goto(I))},onErrorImage:function(t){var e=this.data.faultImage,a=t.target.dataset.imageIndex.split("."),r=a[0],i=a.slice(-1)[0];a.slice(0,-1).reduce((function(t,e){return t[e]}),this.data)[i]=e,this.setData(function(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}({},r,this.data[r]))}})}();
},{isPage:false,isComponent:false,currentFile:'pages/vmall/tpl/order-item.js'});$gwx22_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_0 || [];
function gz$gwx22_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'gotoLogistic'])
Z([3,'info-container'])
Z([[7],[3,'logisticsDetail']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_0=true;
var x=['./pages/vmall/activity/order-detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_0_1()
var xC=e_[x[0]].j
var oD=_mz(z,'view',['catchtap',0,'class',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,2,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(r,oD)
_ic(x[1],e_,x[0],e,s,r,gg);
xC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/activity/order-detail.wxml'] = [$gwx22_XC_0, './pages/vmall/activity/order-detail.wxml'];else __wxAppCode__['pages/vmall/activity/order-detail.wxml'] = $gwx22_XC_0( './pages/vmall/activity/order-detail.wxml' );
	;__wxRoute = "pages/vmall/activity/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/activity/order-detail.js";define("pages/vmall/activity/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=getApp();e.MoviePage({data:{orderInfo:{},skuList:{},address:null,logisticsDetail:null,faultImage:"https://p0.meituan.net/scarlett/b1ed9c8a648bc978af752f5a36e1f54220039.png"},onLoad:function(e){this.fetchOrderDetail(),this.fetchLogisticsDetail()},fetchOrderDetail:function(){var t=this,s=this.options.vorderId,r=e.$user,o=r.userId,a=r.token;e.request().get("/merchandise/vtrade/service/vorder/detail.json").query({userId:o,vorderId:s}).header({token:a,"content-type":"application/json"}).proxy("api").end().then((function(e){if(e.body.success)return e.body.data;throw new Error(e.error)})).then((function(e){e.created&&(e.created=e.created.split(" ")[0]),e.address&&(e.address.hasValue=Object.keys(e.address).some((function(t){return e.address[t]}))),t.setData({orderInfo:e,skuList:e.skuList&&e.skuList.length&&e.skuList[0],address:e.address.hasValue&&e.address})})).catch((function(e){t.toast("订单数据获取失败~")}))},fetchLogisticsDetail:function(){var t=this,s=this.options.vorderId,r=e.$user,o=r.userId,a=r.token;this.loading(),e.request().get("/logistics/expressTracking").config("loading",!0).header({"x-ta":"true",token:a,userId:o}).query("orderId",s).proxy("api").end().then((function(e){t.loading(!1);var s=e.body,r=s.data;s.success?t.setData({logisticsDetail:r}):t.toast(e.body.errMsg)}))},onPullDownRefresh:function(){this.fetchOrderDetail()},gotoLogistic:function(){var t=this.options.vorderId;e.goto("/pages/vmall/vorder/transport?orderId="+t+"&mode=activity")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/activity/order-detail.js'});require("pages/vmall/activity/order-detail.js");$gwx22_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_1 || [];
function gz$gwx22_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'home-container'])
Z([[6],[[7],[3,'bulletinInfo']],[3,'showBulletinBoard']])
Z([[10],[[7],[3,'AdBanner']]])
Z([3,'ad-banner'])
Z([[6],[[7],[3,'allProductsList']],[3,'length']])
Z([3,'productItem'])
Z([[7],[3,'allProductsList']])
Z([3,'index'])
Z([[9],[[9],[[10],[[7],[3,'productItem']]],[[10],[[9],[[9],[[9],[[9],[[8],'defaultImage',[[7],[3,'defaultImage']]],[[8],'shopItemStyle',[1,'list']]],[[8],'imageName',[[2,'+'],[[2,'+'],[1,'allProductsList.'],[[7],[3,'index']]],[1,'.pic']]]],[[8],'showNoInventoryTag',[[2,'!'],[[6],[[7],[3,'productItem']],[3,'haveInventory']]]]],[[8],'showNotStartedTag',[[2,'!'],[[6],[[7],[3,'productItem']],[3,'started']]]]]]],[[10],[[9],[[8],'viewBid',[1,'b_movie_b_81ovys7z_mv']],[[8],'index',[[7],[3,'index']]]]]])
Z([3,'shopItem'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_1=true;
var x=['./pages/vmall/index.wxml','/tpl/ad-banner.wxml','/tpl/vmall-shop-item.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_1_1()
var hG=e_[x[0]].i
var oH=e_[x[0]].j
_ai(hG,x[1],e_,x[0],1,1)
_ai(hG,x[2],e_,x[0],1,36)
var cI=_n('view')
_rz(z,cI,'class',0,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,1,e,s,gg)){oJ.wxVkey=1
}
var aL=_v()
_(cI,aL)
var tM=_oz(z,3,e,s,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],1,1244)
var lK=_v()
_(cI,lK)
if(_oz(z,4,e,s,gg)){lK.wxVkey=1
var oP=_v()
_(lK,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
var cW=_oz(z,9,fS,oR,gg)
var oX=_gd(x[0],cW,e_,d_)
if(oX){
var lY=_1z(z,8,fS,oR,gg) || {}
var cur_globalf=gg.f
oV.wxXCkey=3
oX(lY,lY,oV,gg)
gg.f=cur_globalf
}
else _w(cW,x[0],1,1521)
return cT
}
oP.wxXCkey=2
_2z(z,6,xQ,e,s,gg,oP,'productItem','index','index')
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(r,cI)
_ic(x[3],e_,x[0],e,s,r,gg);
hG.pop()
hG.pop()
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[x[3]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/index.wxml'] = [$gwx22_XC_1, './pages/vmall/index.wxml'];else __wxAppCode__['pages/vmall/index.wxml'] = $gwx22_XC_1( './pages/vmall/index.wxml' );
	;__wxRoute = "pages/vmall/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/index.js";define("pages/vmall/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";function t(t,e,n){return e in t?Object.defineProperty(t,e,{value:n,enumerable:!0,configurable:!0,writable:!0}):t[e]=n,t}var e=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var n=arguments[e];for(var i in n)Object.prototype.hasOwnProperty.call(n,i)&&(t[i]=n[i])}return t},n=require("../../models/url"),i=require("../../tpl/ad-banner"),a=getApp(),o=a.require("scripts/date2");a.MoviePage({val_cid:"c_rozx4d9e",data:{bulletinBoardIsOpen:!1,bulletinInfo:{showBulletinBoard:!1},defaultImage:"https://p0.meituan.net/scarlett/b1ed9c8a648bc978af752f5a36e1f54220039.png",noMoreDesc:"",myCoinNumber:"-",lookMyCoinDetail:"登录即可查看明细",allProductsList:[],productPaging:{offset:0,limit:20}},excapeHtml:function(t){return t.replace(/\\\n/g,(function(t,e,n){return"\\n"}))},onErrorImage:function(e){var n=this.data.defaultImage,i=e.target.dataset.imageIndex.split("."),a=i[0],o=i.slice(-1)[0];i.slice(0,-1).reduce((function(t,e){return t[e]}),this.data)[o]=n,this.setData(t({},a,this.data[a]))},onLoad:function(t){var e=this,n=this.options.redirect,o=[this.fetchBulletinBoard(),this.fetchProductList()];this.loading(!0),n&&this.shareBack(n),a.$user.token&&o.push(this.fetchCoinNum()),Promise.all(o).then((function(){e.loading(!1),e.setData({noMoreDesc:"没有更多啦～"})})).catch((function(t){e.loading(!1),e.setData({noMoreDesc:"没有更多啦～"})})),this.adBanner=new i({page:this,positionIds:"1112"})},onShow:function(){a.$user.token&&this.loginAfter();var t={cityId:a.getPropSafely("$location.city.id",a,1),userId:(a.getUser()||{}).userId||""};this.adBanner.render(t)},onHide:function(){this.setData({bulletinBoardIsOpen:!1})},onTapAdBanner:function(t){this.adBanner.onTapAdBanner(t)},onBannerChagne:function(t){this.adBanner.onBannerChagne(t.detail.current)},onUnLoad:function(){this.onHide()},shareBack:function(t){var e=decodeURIComponent(t);return wx.navigateTo({url:e})},loginCheck:function(t){var e=this;a.$user.token?(this.loginAfter(),t&&t.call(this)):a.checkLogin({success:function(){e.loginAfter(),t&&t.call(e)}})},loginAfter:function(){this.setData({lookMyCoinDetail:"查看明细"}),this.fetchCoinNum()},onOpenBulletinBoard:function(){this.stats("b_jg9oc3y5"),this.setData({bulletinBoardIsOpen:!this.data.bulletinBoardIsOpen})},onReachBottom:function(){this.data.productPaging.hasMore&&this.fetchProductList()},onPullDownRefresh:function(){var t=this;this.setData({productPaging:{offset:0,limit:20}}),a.$user.token&&this.fetchCoinNum(),this.fetchBulletinBoard(),this.fetchProduct().then((function(n){var i=n.resProduct||[];i=i.map((function(t){var n="",i=!0;return t.startBuyingTime&&(i=!1,n={date:new o(1e3*t.startBuyingTime).toString("MM.dd"),time:new o(1e3*t.startBuyingTime).toString("HH:mm")}),e({},t,{startTime:n,started:i})})),t.setData({allProductsList:i,productPaging:n.productPaging})})).catch((function(e){t.handleError(e)})),this.adBanner.refresh()},fetchBulletinBoard:function(){var t=this;return a.request().get("/mallpro/memberMall/notice.json").header({"content-type":"application/json"}).host("api").end().then((function(t){var e=t.body.data;return e||(e={}),e.showBulletinBoard=!0,e.title||(e.showBulletinBoard=!1),e})).then((function(e){e.showBulletinBoard&&t.stats("view","b_movie_b_jg9oc3y5_mv"),e.title=t.excapeHtml(e.title||""),e.content=t.excapeHtml(e.content||""),t.setData({bulletinInfo:e})}))},fetchCoinNum:function(){var t=this;return a.request().get("/merchandise/vcoin/api/vcoin/queryVCoinNum.json").query({coinType:1,userId:a.$user.userId}).header({token:a.$user.token,"content-type":"application/json"}).host("api").end().then((function(t){if(t.body.success)return t.body.data.amountCanUse;throw new Error(t.body.errMsg)})).then((function(e){e||(e="0"),t.setData({myCoinNumber:e,lookMyCoinDetail:"查看明细"})}))},fetchProductList:function(){var t=this;this.fetchProduct().then((function(n){var i=n.resProduct||[];i=i.map((function(t){var n="",i=!0;return t.startBuyingTime&&(i=!1,n={date:new o(1e3*t.startBuyingTime).toString("MM.dd"),time:new o(1e3*t.startBuyingTime).toString("HH:mm")}),e({},t,{startTime:n,started:i})})),t.setData({allProductsList:t.data.allProductsList.concat(i),productPaging:n.productPaging},(function(){i.length&&t.viewReport()}))})).catch()},fetchProduct:function(){var t=this,n=this.data.productPaging,i=n.offset,o=n.limit;return a.request().get("/mallpro/memberMall/list.json").header({"content-type":"application/json"}).query({offset:i,limit:o}).host("api").ta().end().then((function(n){var i=n.body,a=i.data,o=i.paging;if(!a||!a.length)throw t.toastError("没有数据");return{resProduct:a,productPaging:e({},o,{offset:o.offset+o.limit})}}))},gotoMyOrder:function(){this.stats("b_5ebnn57y"),this.loginCheck((function(){a.goto("/pages/vmall/vorder/order-list")}))},gotoCoinDetail:function(){this.stats("b_zjf5mzcu"),this.loginCheck((function(){a.goto("/pages/vmall/vcoin/index")}))},gotoProductDetail:function(e){var n="b_81ovys7z",i=e.currentTarget.dataset,o=i.dealId,r=i.category,s=i.itemIndex,c="/pages/vmall/product-detail?dealId="+o+"&category="+r;this.setTag("movie",t({},this.val_cid,{bid:n,deal_id:o})),this.stats(n,{deal_id:o,index:s}),a.goto(c)},onShareAppMessage:function(){var t=a.$user.wxUserInfo,e=t&&t.userInfo,i=e&&e.nickName||"你的好友",o=n.getCurrentPageUrlWithArgs();return{title:i+"@你，在这里可以免费换礼物！",path:o="/pages/movie/index?"+a.shareParams({redirect:"/"+o}),imageUrl:"https://p1.meituan.net/scarlett/658454903c5c34462e57f4514dd6893966015.png"}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/index.js'});require("pages/vmall/index.js");$gwx22_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_2 || [];
function gz$gwx22_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'pre-order-container'])
Z([[2,'=='],[[7],[3,'category']],[1,10002]])
Z([[9],[[10],[[7],[3,'orderInfo']]],[[10],[[9],[[8],'notGotoDetail',[1,true]],[[8],'imageName',[1,'orderInfo']]]]])
Z([3,'orderItem'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_2=true;
var x=['./pages/vmall/pre-order.wxml','./tpl/order-item.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_2_1()
var t1=e_[x[0]].i
var e2=e_[x[0]].j
_ai(t1,x[1],e_,x[0],1,1)
var b3=_n('view')
_rz(z,b3,'class',0,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,1,e,s,gg)){o4.wxVkey=1
}
var x5=_v()
_(b3,x5)
var o6=_oz(z,3,e,s,gg)
var f7=_gd(x[0],o6,e_,d_)
if(f7){
var c8=_1z(z,2,e,s,gg) || {}
var cur_globalf=gg.f
x5.wxXCkey=3
f7(c8,c8,x5,gg)
gg.f=cur_globalf
}
else _w(o6,x[0],1,883)
o4.wxXCkey=1
_(r,b3)
_ic(x[2],e_,x[0],e,s,r,gg);
t1.pop()
e2.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/pre-order.wxml'] = [$gwx22_XC_2, './pages/vmall/pre-order.wxml'];else __wxAppCode__['pages/vmall/pre-order.wxml'] = $gwx22_XC_2( './pages/vmall/pre-order.wxml' );
	;__wxRoute = "pages/vmall/pre-order";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/pre-order.js";define("pages/vmall/pre-order.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return function(e,t){var s=[],a=!0,r=!1,n=void 0;try{for(var d,o=e[Symbol.iterator]();!(a=(d=o.next()).done)&&(s.push(d.value),!t||s.length!==t);a=!0);}catch(e){r=!0,n=e}finally{try{!a&&o.return&&o.return()}finally{if(r)throw n}}return s}(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")},t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var a in s)Object.prototype.hasOwnProperty.call(s,a)&&(e[a]=s[a])}return e},s=require("./tpl/order-item"),a=getApp();a.MoviePage({val_cid:"c_ma9v96nu",data:{hasPay:!1,dealId:"",category:"",hasAddress:!1,authorizeError:!1,address:{username:"",phone:"",province:"",city:"",district:"",detail:""},orderInfo:{dealList:[]},faultImage:"https://p0.meituan.net/scarlett/b1ed9c8a648bc978af752f5a36e1f54220039.png"},onLoad:function(e){var t=e.dealId,a=e.category,r=e.topicId;this.setData({dealId:t||"",category:a||"",topicId:r||""}),this.fetchOrderDetail({dealId:t,category:a}),this.orderItem=new s,this.getDefaultAddress()},onShow:function(){this.data.hasAddress||this.getDefaultAddress()},fetchOrderDetail:function(e){var s=this;a.request().get("/gprice/preOrder.json").config("loading",!0).query(t({},e,{uuid:a.$uuidV2,channelId:a.channelId,version_name:a.config.version})).host("api").ta().end().then((function(e){if(!e.body.success)throw s.toastError(e.body.errMsg);return e.body.data.merchandise})).then((function(e){if(!e)throw s.toastError("网络错误");var t=e.childDealVOList&&e.childDealVOList[0],a=[];a.push({dealId:t&&t.dealId||e.majorDealId,quantity:1});var r={dealList:a,hideOrderHeader:!0,totalVirtualCoin:e.sellPrice,payVirtualCoin:e.sellPrice,skuList:[{skuId:e.majorDealId,skuName:e.title,skuPic:e.imageUrl,sellPrice:e.sellPrice}]};s.setData({orderInfo:r})})).catch(this.handleError.bind(this,"page"))},submitPay:function(){var t=this;this.stats("b_movie_93dohb01_mc"),a.network().then((function(e){"none"===e&&t.toast("网络超时，请稍后重试")}));var s=this.data,r=(s.address,s.hasAddress),n=(s.merchandise,s.hasPay),d=s.category;return n?void this.toast("已经提交了"):10002!=d||r?void a.riskWrapper((function(s){var r=e(s,3),n=r[0],d=r[1],o=r[2],i=t.data.address,c=i.detail,u=i.postcode,h=i.username,l=i.province,p=i.city,f=i.district,v=i.phone,m=i.id;d.wechatFingerprint=o,d.uuid=a.$uuidV2,t.setData({hasPay:!0}),t.getAddressData("/user/address.json",{channelId:a.channelId,desensitization:1}).then((function(e){for(var s=v,r=0;r<e.length;r++)if(e[r].id===m){s=e[r].phone;break}a.request().post("/merchandise/vtrade/submitVirtualOrder.json").query({code:n.code}).send({dealList:t.data.orderInfo.dealList,uuid:a.$uuidV2,version_name:a.config.version,ci:a.$location.city?a.$location.city.id:1,channelId:a.channelId,clientType:a.clientType,openid:a.$user.openId,wxAppId:a.appId,fingerprint:o,deviceInfoByQQ:d,detail:c,postcode:u,consigneeName:h,provinceName:l,cityName:p,countyName:f,phone:s,addressId:m}).header({"x-ta":!0,token:a.$user.token,"content-type":"application/x-www-form-urlencoded"}).proxy("api").end().then((function(e){if(!e.body.success)throw new Error(e.body.errMsg);var s=e.body.data.orderId;t.stats("b_vv0lgm2x",{order_id:s,status:!0,reason:""}),t.stats("order","b_movie_d0cwiv51_bo",{order_id:s});try{t.saveOrderToCarousel()}catch(e){t.reportError({message:"喵币保存用户购买信息出错",error:{stack:e.stack,message:e.message}})}t.toast("支付成功，即将前往订单详情",800,(function(){var e="/pages/vmall/vorder/order-detail?vorderId="+s;wx.redirectTo({url:e})}))})).catch((function(e){t.stats("b_vv0lgm2x",{order_id:"",status:!1,reason:e.message}),t.setData({hasPay:!1}),t.toast(e.message)}))}))})):void this.toast("请先选择地址")},getDefaultAddress:function(){var e=this,s=this.data.address;this.getAddressData("/user/address/default.json",{channelId:a.channelId,desensitization:1}).then((function(a){e.setData({hasAddress:!0,address:t({},s,a)})})).catch((function(t){e.getAddressList()}))},getAddressList:function(){var e=this,s=this.data.address;this.getAddressData("/user/address.json",{channelId:a.channelId,desensitization:1}).then((function(a){e.setData({hasAddress:!0,address:t({},s,a[0]||{})})}))},onAddressTap:function(e){var t=this;wx.getSetting({success:function(e){e&&"getSetting:ok"===e.errMsg&&!1===e.authSetting["scope.address"]&&wx.showModal({title:"警告",content:"您点击了拒绝授权,将无法正常显示地址信息,点击确定重新获取授权",confirmText:"去开启",confirmColor:"#2FB922",success:function(e){e.confirm&&wx.openSetting({success:function(e){e.authSetting&&!e.authSetting["scope.address"]&&(t.setData({authorizeError:!0}),t.toast("你没有授权地址信息~"))}})}})}}),wx.authorize({scope:"scope.address",success:function(){wx.chooseAddress({success:function(e){t.saveAddress(e)}})},fail:function(e){t.setData({authorizeError:!0})}})},saveAddress:function(e){var t=this,s=this.data.address,a={username:e.userName,phone:e.telNumber,province:e.provinceName,city:e.cityName,detail:e.detailInfo,postcode:e.postalCode,district:e.countyName,provinceId:0,cityId:0,districtId:0},r=!0,n="/user/address.json";s&&s.addressId&&(n="/user/address/"+s.id+".json",a.addressId=s.addressId,r=a.username!==s.username||a.province!==s.province||a.city!==s.city||a.district!==s.district||a.postcode!==s.postcode||a.phone!==s.phone||a.detail!==s.detail),r&&this.postAddressData(n,a).then((function(e){e&&e.id&&t.setData({hasAddress:!0,address:e})})).catch((function(e){t.setData({authorizeError:!0}),t.toast("地址或用户名过长，保存失败！")}))},postAddressData:function(e,s){return a.request().post("/sns/"+e).send(t({},s,{channelId:a.channelId})).header({"content-type":"application/x-www-form-urlencoded",uuid:a.$uuidV2,token:a.$user.token}).host("api").end().then((function(e){if(e.body.data)return e.body.data.address;throw new Error(e.msg)}))},getAddressData:function(e,s){return a.request().get("/sns/"+e).header({"content-type":"application/json",uuid:a.$uuidV2,token:a.$user.token}).query(t({},s)).host("api").end().then((function(e){return e.body.data.address}))},saveOrderToCarousel:function(){if(this.data.topicId){var e=a.$user,t={topicId:+this.data.topicId,avatar:e.wxUserInfo.userInfo.avatarUrl,nickname:e.wxUserInfo.userInfo.nickName,dealName:this.data.orderInfo.skuList[0].skuName,currTime:Date.now()};a.request().post("/mallpro/memberMall/save/carousel.json").send(t).header({"content-type":"application/json"}).proxy("api").end()}}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/pre-order.js'});require("pages/vmall/pre-order.js");$gwx22_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_3 || [];
function gz$gwx22_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'product-container'])
Z([[2,'&&'],[[6],[[7],[3,'derivativeDetail']],[3,'detailImages']],[[6],[[6],[[7],[3,'derivativeDetail']],[3,'detailImages']],[3,'length']]])
Z([[2,'&&'],[[6],[[7],[3,'derivativeDetail']],[3,'terms']],[[6],[[6],[[7],[3,'derivativeDetail']],[3,'terms']],[3,'length']]])
Z([[6],[[7],[3,'derivativeDetail']],[3,'terms']])
Z([3,'title'])
Z([[2,'&&'],[[2,'=='],[[6],[[7],[3,'derivativeDetail']],[3,'category']],[1,'10001']],[[2,'=='],[[6],[[7],[3,'item']],[3,'title']],[1,'温馨提示']]])
Z([3,'contents'])
Z([[6],[[7],[3,'item']],[3,'content']])
Z([3,'index'])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'content']],[[6],[[6],[[7],[3,'item']],[3,'content']],[3,'length']]])
Z(z[6])
Z(z[7])
Z(z[8])
Z(z[9])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_3=true;
var x=['./pages/vmall/product-detail.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_3_1()
var o0=e_[x[0]].j
var cAB=_n('scroll-view')
_rz(z,cAB,'class',0,e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,1,e,s,gg)){oBB.wxVkey=1
}
var lCB=_v()
_(cAB,lCB)
if(_oz(z,2,e,s,gg)){lCB.wxVkey=1
var aDB=_v()
_(lCB,aDB)
var tEB=function(bGB,eFB,oHB,gg){
var oJB=_v()
_(oHB,oJB)
if(_oz(z,5,bGB,eFB,gg)){oJB.wxVkey=1
var fKB=_v()
_(oJB,fKB)
var cLB=function(oNB,hMB,cOB,gg){
var lQB=_v()
_(cOB,lQB)
if(_oz(z,9,oNB,hMB,gg)){lQB.wxVkey=1
}
lQB.wxXCkey=1
return cOB
}
fKB.wxXCkey=2
_2z(z,7,cLB,bGB,eFB,gg,fKB,'contents','index','index')
}
else{oJB.wxVkey=2
var aRB=_v()
_(oJB,aRB)
var tSB=function(bUB,eTB,oVB,gg){
var oXB=_v()
_(oVB,oXB)
if(_oz(z,13,bUB,eTB,gg)){oXB.wxVkey=1
}
oXB.wxXCkey=1
return oVB
}
aRB.wxXCkey=2
_2z(z,11,tSB,bGB,eFB,gg,aRB,'contents','index','index')
}
oJB.wxXCkey=1
return oHB
}
aDB.wxXCkey=2
_2z(z,3,tEB,e,s,gg,aDB,'item','index','title')
}
oBB.wxXCkey=1
lCB.wxXCkey=1
_(r,cAB)
_ic(x[1],e_,x[0],e,s,r,gg);
o0.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/product-detail.wxml'] = [$gwx22_XC_3, './pages/vmall/product-detail.wxml'];else __wxAppCode__['pages/vmall/product-detail.wxml'] = $gwx22_XC_3( './pages/vmall/product-detail.wxml' );
	;__wxRoute = "pages/vmall/product-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/product-detail.js";define("pages/vmall/product-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var a=arguments[e];for(var n in a)Object.prototype.hasOwnProperty.call(a,n)&&(t[n]=a[n])}return t},e=require("../../models/url"),a=getApp();a.MoviePage({val_cid:"c_o3ua2jhb",data:{faultImage:"https://p0.meituan.net/scarlett/b1ed9c8a648bc978af752f5a36e1f54220039.png",currentImg:0,lengthImg:0,derivativeDetail:{}},onLoad:function(t){var e=this.options.redirect;e&&this.shareBack(e);var n=a.$user.token,r=void 0===n?"":n;this.fetchProductDetail(r)},shareBack:function(t){var e=decodeURIComponent(t);wx.navigateTo({url:e})},onPullDownRefresh:function(){var t=a.$user.token,e=void 0===t?"":t;this.fetchProductDetail(e)},fetchProductDetail:function(t){var e=this,n=this.options,r=n.dealId,i=n.category;return a.request().get("/goods/queryDealById.json").config("loading",!0).query({dealId:r,category:i,uuid:a.$uuidV2,version_name:a.config.version,channelId:a.channelId,userid:a.$user.userId,openId:a.$openId}).host("api").ta().end().then((function(t){if(t.body.success)return t.body.data.derivativeDetail;throw new Error(t.body.errMsg)})).then((function(t){var a={10001:["有效期","使用时间","使用人数","预约提醒","其他","产品咨询"],10002:["产品咨询","配送时段","售后保障","配送费用"],100020:["产品咨询","配送时段","售后保障","配送费用"]};t.terms=t.terms&&t.terms.filter((function(e){var n=/(https:[\w|=|\?|\.|\/|&|-]+)/g;e.content&&-1!==e.content.indexOf("\n")?e.content=e.content.split("\n"):e.content=[e.content];var r=[];return e.content.forEach((function(t){var e=[];return t.split(n).forEach((function(t){n.test(t)?e.push({type:1,text:t}):t.trim()&&e.push({type:0,text:t})})),0!==e.length&&r.push(e),e})),e.content=r,a[t.category].indexOf(e.title)<0})),e.setData({derivativeDetail:t,currentImg:1,lengthImg:t.titleImages.length-1})})).catch((function(t){e.toast("网络超时,请稍后再试")}))},gotoPreOrder:function(){var t=this.options.topicId,e=this.data.derivativeDetail,n="/pages/vmall/pre-order?dealId="+e.dealId+"&category="+e.category+"&topicId="+t;a.goto(n)},onErrorImage:function(t){var e=this.data.faultImage,a=t.target.dataset.imageIndex.split("."),n=a[0],r=a.slice(-1)[0];a.slice(0,-1).reduce((function(t,e){return t[e]}),this.data)[r]=e,this.setData(function(t,e,a){return e in t?Object.defineProperty(t,e,{value:a,enumerable:!0,configurable:!0,writable:!0}):t[e]=a,t}({},n,this.data[n]))},gotoBuy:function(){var t=this;if(this.clickBtnStats(),this.data.derivativeDetail.canBuy){var e=a.$user.token,n=void 0===e?"":e;this.fetchProductDetail(n).then((function(){t.data.derivativeDetail.canBuy&&(a.$user.token?t.loginAfter():a.checkLogin({success:function(){var e=a.$user.token;t.fetchProductDetail(e).then((function(){t.loginAfter()}))}}))}))}},clickBtnStats:function(){var t=this.data.derivativeDetail,e=t.canBuy,a=t.canNotBuyReason,n="buy";if(!e)switch(a){case"喵币不足":n="noMoney";break;case"卖光啦~":case"已售罄":n="soldOut";break;case"即将开始":n="notBegin";break;case"已下架":n="offline";break;default:n="buy"}this.stats("b_uef2zjtv",{status:n})},loginAfter:function(){var t=this.data.derivativeDetail,e=t.canBuy,a=t.canNotBuyReason;e||"即将开始"===a?this.gotoPreOrder():this.toast(a)},onPreviewImage:function(t){var e=a.getPropSafely("currentTarget.dataset.img",t,null);if(e){var n=t.currentTarget.dataset.index;this.stats("b_movie_xfik7twg_mc",{index:n}),wx.previewImage({current:e,urls:[e]})}},onShareAppMessage:function(){var n=this.data.derivativeDetail,r=n.title,i=n.firstTitle,o=n.secondTitle,s=n.titleImages,c=r;r||(c=i+""+o);var u=e.getCurrentPageUrlWithArgs(),d={title:c+"不错，快来看看吧",path:u="/pages/movie/index?"+a.shareParams({redirect:"/"+u})};return s&&s.length&&(d.imageUrl=s[0]),t({},d)},onSwiperChange:function(t){var e=t.detail.current;this.setData({currentImg:e+1})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/product-detail.js'});require("pages/vmall/product-detail.js");$gwx22_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_4 || [];
function gz$gwx22_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'closeType'])
Z([3,'income-expenditure-container'])
Z([[7],[3,'displayType']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_4=true;
var x=['./pages/vmall/vcoin/index.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_4_1()
var cZB=e_[x[0]].j
var h1B=_mz(z,'view',['bindtap',0,'class',1],[],e,s,gg)
var o2B=_v()
_(h1B,o2B)
if(_oz(z,2,e,s,gg)){o2B.wxVkey=1
}
o2B.wxXCkey=1
_(r,h1B)
_ic(x[1],e_,x[0],e,s,r,gg);
cZB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vcoin/index.wxml'] = [$gwx22_XC_4, './pages/vmall/vcoin/index.wxml'];else __wxAppCode__['pages/vmall/vcoin/index.wxml'] = $gwx22_XC_4( './pages/vmall/vcoin/index.wxml' );
	;__wxRoute = "pages/vmall/vcoin/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/vcoin/index.js";define("pages/vmall/vcoin/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({val_cid:"c_po3rjhw5",data:{currentCoinCount:"-",accountChangeRecordVOSList:[{data:[],paging:{pageNum:0,hasMore:!0}},{data:[],paging:{pageNum:0,hasMore:!0}},{data:[],paging:{pageNum:0,hasMore:!0}}],displayType:!1,typeList:[],typeNumList:[],choseDisplayType:0},onLoad:function(e){var a=this;this.options&&this.options.choseDisplayType&&this.setData({choseDisplayType:e.choseDisplayType}),t.$user.token?this.loginAfter():t.checkLogin({success:function(){a.loginAfter()}})},loginAfter:function(){this.fetchCoinNum(),this.fetchDetailData()},fetchCoinNum:function(){var e=this;t.request().get("/merchandise/vcoin/api/vcoin/queryVCoinNum.json").config("loading",!0).query({coinType:1,userId:t.$user.userId}).header({token:t.$user.token,"content-type":"application/json"}).proxy("api").end().then((function(t){if(!t.body.success)throw new Error(t.tError);return t.body.data.amountCanUse})).then((function(t){e.setData({currentCoinCount:t})})).catch((function(t){e.toast("查询喵币数目失败~")}))},fetchDetailData:function(){var e=this,a=this.data,n=a.choseDisplayType,o=a.accountChangeRecordVOSList;return t.request().get("/merchandise/vcoin/api/record/queryRecord.json").config("loading",!0).query({coinType:1,pageNum:o[n].paging.pageNum,queryType:n}).header({token:t.$user.token,"content-type":"application/json;charset=utf-8"}).proxy("api").end().then((function(t){if(t.body.success)return t.body.data;throw new Error(t.body.errMsg)})).then((function(t){var a=t.typeMap,n=t.accountChangeRecordVOS,o=t.pageNum,i=e.data,s=i.accountChangeRecordVOSList,c=i.choseDisplayType,r=[],h=t.hasMore,p=Object.keys(a);p.forEach((function(t){r.push(a[t])})),n.forEach((function(t,e,a){var n=new Date(t.changeTime),o=n.getMonth()>=9?n.getMonth()+1:"0"+(n.getMonth()+1),i=n.getDate()>9?n.getDate():"0"+n.getDate();t.changeTime=n.getFullYear()+"."+o+"."+i,parseInt(t.changeNum,10)>0?(t.isAddOrMinus="add",t.changeNum="+"+t.changeNum):t.isAddOrMinus="minus"})),[].push.apply(s[c].data,n),s[c].paging={hasMore:h,pageNum:parseInt(o+1,10)},e.setData({typeList:p,typeNumList:r,accountChangeRecordVOSList:s})})).catch((function(t){e.toast("查询喵币记录失败~")}))},onReachBottom:function(){var t=this.data;t.accountChangeRecordVOSList[t.choseDisplayType].paging.hasMore&&this.fetchDetailData()},onDisplayType:function(){this.stats("view","b_movie_2uo1vmbh_mv"),this.setData({displayType:!0})},closeType:function(){this.setData({displayType:!1})},onCloseDisplayType:function(t){var e=t.target.dataset.index;if(void 0!==e){this.stats("b_ucapsueh",{type:["all","pay","checkIn"][e]}),e!==this.data.choseDisplayType&&(this.setData({choseDisplayType:e}),this.fetchDetailData()),this.closeType()}},gotoMiaoCoinRules:function(){this.stats("b_ha3mpqr2"),t.goto("/pages/vmall/vcoin/miao-coin-rules")}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/vcoin/index.js'});require("pages/vmall/vcoin/index.js");$gwx22_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_5 || [];
function gz$gwx22_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_5=true;
var x=['./pages/vmall/vcoin/miao-coin-rules.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_5_1()
var o4B=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
o4B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vcoin/miao-coin-rules.wxml'] = [$gwx22_XC_5, './pages/vmall/vcoin/miao-coin-rules.wxml'];else __wxAppCode__['pages/vmall/vcoin/miao-coin-rules.wxml'] = $gwx22_XC_5( './pages/vmall/vcoin/miao-coin-rules.wxml' );
	;__wxRoute = "pages/vmall/vcoin/miao-coin-rules";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/vcoin/miao-coin-rules.js";define("pages/vmall/vcoin/miao-coin-rules.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";getApp().MoviePage({val_cid:"c_aczcrqbo",data:{}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/vcoin/miao-coin-rules.js'});require("pages/vmall/vcoin/miao-coin-rules.js");$gwx22_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_6 || [];
function gz$gwx22_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order-container'])
Z([[2,'&&'],[[2,'&&'],[[2,'==='],[[6],[[7],[3,'orderInfo']],[3,'vorderType']],[1,1]],[[2,'!'],[[7],[3,'isExportOrder']]]],[[2,'||'],[[2,'==='],[[6],[[7],[3,'orderInfo']],[3,'mainStatus']],[1,1]],[[2,'==='],[[6],[[7],[3,'orderInfo']],[3,'mainStatus']],[1,4]]]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'orderInfo']],[3,'vorderType']],[1,1]],[[2,'!'],[[7],[3,'isExportOrder']]]])
Z([3,'order-detail'])
Z([[9],[[9],[[10],[[7],[3,'orderInfo']]],[[10],[[9],[[9],[[9],[[8],'hideOrderHeader',[[7],[3,'hideOrderHeader']]],[[8],'gotoDetail',[[7],[3,'gotoDetail']]]],[[8],'orderId',[[6],[[6],[[7],[3,'orderInfo']],[3,'skuList']],[1,0]]]],[[8],'imageName',[1,'orderInfo']]]]],[[10],[[9],[[8],'bid_data',[[7],[3,'bidData']]],[[8],'bid_val_lab',[[9],[[8],'deal_id',[[6],[[6],[[6],[[7],[3,'orderInfo']],[3,'skuList']],[1,0]],[3,'skuId']]],[[8],'order_id',[[6],[[7],[3,'orderInfo']],[3,'vorderId']]]]]]]])
Z([3,'orderItem'])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'orderInfo']],[3,'refundStatus']]],[[2,'==='],[[6],[[7],[3,'orderInfo']],[3,'vorderType']],[1,2]]])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_6=true;
var x=['./pages/vmall/vorder/order-detail.wxml','../tpl/order-item.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_6_1()
var a6B=e_[x[0]].i
var t7B=e_[x[0]].j
_ai(a6B,x[1],e_,x[0],1,1)
var e8B=_n('view')
_rz(z,e8B,'class',0,e,s,gg)
var b9B=_v()
_(e8B,b9B)
if(_oz(z,1,e,s,gg)){b9B.wxVkey=1
}
var o0B=_v()
_(e8B,o0B)
if(_oz(z,2,e,s,gg)){o0B.wxVkey=1
}
var oBC=_v()
_(e8B,oBC)
var fCC=_oz(z,5,e,s,gg)
var cDC=_gd(x[0],fCC,e_,d_)
if(cDC){
var hEC=_1z(z,4,e,s,gg) || {}
var cur_globalf=gg.f
oBC.wxXCkey=3
cDC(hEC,hEC,oBC,gg)
gg.f=cur_globalf
}
else _w(fCC,x[0],1,1218)
var xAC=_v()
_(e8B,xAC)
if(_oz(z,6,e,s,gg)){xAC.wxVkey=1
}
b9B.wxXCkey=1
o0B.wxXCkey=1
xAC.wxXCkey=1
_(r,e8B)
_ic(x[2],e_,x[0],e,s,r,gg);
a6B.pop()
t7B.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vorder/order-detail.wxml'] = [$gwx22_XC_6, './pages/vmall/vorder/order-detail.wxml'];else __wxAppCode__['pages/vmall/vorder/order-detail.wxml'] = $gwx22_XC_6( './pages/vmall/vorder/order-detail.wxml' );
	;__wxRoute = "pages/vmall/vorder/order-detail";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/vorder/order-detail.js";define("pages/vmall/vorder/order-detail.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var e=require("../tpl/order-item"),t=getApp(),r={order_id:""};t.MoviePage({val_cid:"c_9qpag738",val_val:r,data:{hideOrderHeader:!0,bidData:"b_movie_dl1auq8z_mc",gotoDetail:"gotoProductDetail",orderInfo:{},isExportOrder:!1,redirect:"",mainStatus:1,mainDesc:["交易成功","待付款","待发货","已发货","已退币"],faultImage:"https://p0.meituan.net/scarlett/b1ed9c8a648bc978af752f5a36e1f54220039.png"},onLoad:function(t){this.orderItem=new e;var o=this.options,a=o.redirect,i=void 0===a?"":a,s=o.vorderId;this.setData({redirect:i}),r.order_id=s,this.fetchOrderDetail()},onUnload:function(){"payback"===this.data.redirect&&wx.navigateBack({delta:1})},fetchOrderDetail:function(){var e=this,r=this.options.vorderId,o=t.$user,a=o.userId,i=o.token;t.request().get("/merchandise/vtrade/service/vorder/detail.json").query({userId:a,vorderId:r}).header({token:i,"content-type":"application/json"}).proxy("api").end().then((function(e){if(e.body.success)return e.body.data;throw new Error(e.error)})).then((function(t){var r="已支付成功，等待喵喵发货";t.refundStatus&&(t.mainStatus=5),r={tradeSuccess:"感谢对喵喵的支持",prePay:"等待付款中",preDeliver:"已支付成功，等待喵喵发货",shipped:"商品正在途中，请等待收货",refund:"喵币已退款至您的账户"}[["","tradeSuccess","prePay","preDeliver","shipped","refund"][t.mainStatus]]||r,t.statusDescContent=r,2==t.vorderType&&3==t.mainStatus&&(t.statusDescContent="已支付成功，请耐心等候");var o=0!==t.skuList.length?t.skuList[0]:{},a=o.skuId,i=void 0===a?"":a,s=o.parentId,n=void 0===s?"":s,d=o.skuType,c=+(1===(void 0===d?"":d)?n:i);e.setData({orderInfo:t,isExportOrder:c<=300})})).catch((function(t){e.toast("订单数据获取失败~")}))},onPullDownRefresh:function(){this.fetchOrderDetail()},contact:function(e){this.stats("b_mcmr0wqt"),wx.makePhoneCall({phoneNumber:e.currentTarget.dataset.num})},gotoCoupon:function(){this.stats("b_movie_5s4pgkqh_mc"),t.goto("/pages/membercard/coupons")},gotoLogistic:function(){var e=this.options.vorderId;this.stats("b_movie_y80pvpay_mc",{order_id:e}),t.goto("/pages/vmall/vorder/transport?orderId="+e)}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/vorder/order-detail.js'});require("pages/vmall/vorder/order-detail.js");$gwx22_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_7 || [];
function gz$gwx22_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'order'])
Z([[7],[3,'orderList']])
Z([3,'vorderId'])
Z([[9],[[9],[[10],[[7],[3,'order']]],[[10],[[9],[[8],'mv_bid',[[7],[3,'mv_bid']]],[[8],'bid_val_lab',[[9],[[8],'deal_id',[[6],[[6],[[6],[[7],[3,'order']],[3,'skuList']],[1,0]],[3,'skuId']]],[[8],'order_id',[[6],[[7],[3,'order']],[3,'vorderId']]]]]]]],[[10],[[9],[[9],[[9],[[9],[[8],'bid_data',[[7],[3,'bid_data']]],[[8],'mainDesc',[[7],[3,'mainDesc']]]],[[8],'contentBackGd',[1,true]]],[[8],'gotoDetail',[[7],[3,'gotoDetail']]]],[[8],'imageName',[[2,'+'],[1,'orderList.'],[[7],[3,'index']]]]]]])
Z([3,'orderItem'])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_7=true;
var x=['./pages/vmall/vorder/order-list.wxml','../tpl/order-item.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_7_1()
var cGC=e_[x[0]].i
var oHC=e_[x[0]].j
_ai(cGC,x[1],e_,x[0],1,1)
var lIC=_v()
_(r,lIC)
var aJC=function(eLC,tKC,bMC,gg){
var xOC=_v()
_(bMC,xOC)
var oPC=_oz(z,4,eLC,tKC,gg)
var fQC=_gd(x[0],oPC,e_,d_)
if(fQC){
var cRC=_1z(z,3,eLC,tKC,gg) || {}
var cur_globalf=gg.f
xOC.wxXCkey=3
fQC(cRC,cRC,xOC,gg)
gg.f=cur_globalf
}
else _w(oPC,x[0],1,149)
return bMC
}
lIC.wxXCkey=2
_2z(z,1,aJC,e,s,gg,lIC,'order','index','vorderId')
_ic(x[2],e_,x[0],e,s,r,gg);
cGC.pop()
oHC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[x[2]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vorder/order-list.wxml'] = [$gwx22_XC_7, './pages/vmall/vorder/order-list.wxml'];else __wxAppCode__['pages/vmall/vorder/order-list.wxml'] = $gwx22_XC_7( './pages/vmall/vorder/order-list.wxml' );
	;__wxRoute = "pages/vmall/vorder/order-list";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/vorder/order-list.js";define("pages/vmall/vorder/order-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=Object.assign||function(t){for(var e=1;e<arguments.length;e++){var r=arguments[e];for(var i in r)Object.prototype.hasOwnProperty.call(r,i)&&(t[i]=r[i])}return t},e=require("../tpl/order-item"),r=getApp();r.MoviePage({val_cid:"c_lw9bll3j",data:{val_cid:"c_lw9bll3j",bid_data:"b_u4v4an89",mv_bid:"b_movie_cbsio5km_mv",gotoDetail:"gotoOrderDetail",noMoreDesc:"",orderList:[],mainDesc:["交易成功","待付款","待发货","已发货"],paging:{offset:0,limit:10},faultImage:"https://p0.meituan.net/scarlett/b1ed9c8a648bc978af752f5a36e1f54220039.png"},onLoad:function(){this.orderItem=new e,r.$user.token?this.loginAfter():r.checkLogin({success:function(){this.loginAfter()}})},onPullDownRefresh:function(){this.setData({paging:{offset:0,limit:10,hasMore:!0}}),this.fetchOrderList(!0)},loginAfter:function(){this.fetchOrderList()},fetchOrderList:function(e){var i=this,o=this.data,n=o.paging,a=o.orderList,s=n.offset,c=n.limit;r.request().get("/merchandise/vorder/service/vorder/list").query({userId:r.$user.userId,bizType:1,offset:s,limit:c}).header({token:r.$user.token,"content-type":"application/json"}).proxy("api").end().then((function(t){if(t.body.success)return t.body;throw i.toastError(t.body.errMsg)})).then((function(r){r.data&&r.data.length||i.data.orderList.length?(e&&(a.length=0),i.setData({orderList:a.concat(r.data),paging:t({},r.paging,{offset:r.paging.offset+r.data.length})},(function(){i.viewReport()}))):i.setData({errPage:!0,err_title:"你还没有订单哦",err_content:"快去下单吧～"})})).catch((function(t){i.showErrorPage(t.errType)}))},onReachBottom:function(){this.data.paging.hasMore&&this.fetchOrderList()}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/vorder/order-list.js'});require("pages/vmall/vorder/order-list.js");$gwx22_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx22_XC_8 || [];
function gz$gwx22_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'!=='],[[7],[3,'mode']],[1,'activity']])
Z(z[0])
Z([[2,'==='],[[7],[3,'mode']],[1,'activity']])
})(__WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx22_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx22_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx22_XC_8=true;
var x=['./pages/vmall/vorder/transport.wxml','/footer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx22_XC_8_1()
var oTC=e_[x[0]].j
var cUC=_v()
_(r,cUC)
if(_oz(z,0,e,s,gg)){cUC.wxVkey=1
}
var oVC=_v()
_(r,oVC)
if(_oz(z,1,e,s,gg)){oVC.wxVkey=1
}
var lWC=_v()
_(r,lWC)
if(_oz(z,2,e,s,gg)){lWC.wxVkey=1
}
_ic(x[1],e_,x[0],e,s,r,gg);
_ic(x[1],e_,x[0],e,s,r,gg);
cUC.wxXCkey=1
oVC.wxXCkey=1
lWC.wxXCkey=1
oTC.pop()
oTC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1],x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx22_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx22_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/vmall/vorder/transport.wxml'] = [$gwx22_XC_8, './pages/vmall/vorder/transport.wxml'];else __wxAppCode__['pages/vmall/vorder/transport.wxml'] = $gwx22_XC_8( './pages/vmall/vorder/transport.wxml' );
	;__wxRoute = "pages/vmall/vorder/transport";__wxRouteBegin = true;__wxAppCurrentFile__="pages/vmall/vorder/transport.js";define("pages/vmall/vorder/transport.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
!function(){"use strict";var t=getApp();t.MoviePage({val_cid:"c_k7tlvpga",data:{addressStatus:["在途中","已揽收","疑难","已签收","退签","同城派送中","退回","转单"],logisticsDetail:{}},onLoad:function(t){this.options=t,this.loading(!0),this.fetchLogisticsDetail(),this.setData({mode:t.mode})},fetchLogisticsDetail:function(){var e=this,s=this.options.orderId,i=t.$user,a=i.userId,o=i.token;this.loading(),t.request().get("/logistics/expressTracking").config("loading",!0).header({"x-ta":"true",token:o,userId:a}).query("orderId",s).proxy("api").end().then((function(t){e.loading(!1);var s=t.body,i=s.data;if(s.success){var a=i.expressCompanyName.indexOf("快递");a>-1&&(i.expressCompanyName=i.expressCompanyName.slice(0,a)),e.setData({logisticsDetail:i})}else e.toast(t.body.errMsg)}))},copyLogisticsId:function(t){this.stats("movie_rqxhqxzc");var e=t.currentTarget.dataset.number.toString();wx.setClipboardData({data:e,success:function(t){},complete:function(){}})}})}();
},{isPage:true,isComponent:true,currentFile:'pages/vmall/vorder/transport.js'});require("pages/vmall/vorder/transport.js");