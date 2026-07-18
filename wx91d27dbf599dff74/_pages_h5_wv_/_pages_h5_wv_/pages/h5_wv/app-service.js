var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/act/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/activity/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/bridge/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/cube/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/events/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/hdcp/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/mjcx/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/mjgj/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/promote/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/ptcx/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/qrcode/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/sjcp/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/sns/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/ttt/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('pages/h5_wv/ywyy/index',{"navigationBarBackgroundColor":"#FFFFFF","navigationBarTextStyle":"black","usingComponents":{}});__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/act/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/activity/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/bridge/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/cube/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/events/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/hdcp/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/mjcx/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/mjgj/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/promote/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/ptcx/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/qrcode/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/sjcp/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/sns/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/ttt/index",["pages/h5/index"]);__wxCodeSpace__.addTemplateDependencies("pages/h5_wv/ywyy/index",["pages/h5/index"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx58=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58 || [];
__WXML_GLOBAL__.ops_set.$gwx58=z;
__WXML_GLOBAL__.ops_init.$gwx58=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx58();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/h5_wv/bridge/websocket_sdk/base64.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function r(r,e){if(!(r instanceof e))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var e=function(){function r(r,e){for(var t=0;t<e.length;t++){var o=e[t];o.enumerable=o.enumerable||!1,o.configurable=!0,"value"in o&&(o.writable=!0),Object.defineProperty(r,o.key,o)}}return function(e,t,o){return t&&r(e.prototype,t),o&&r(e,o),e}}(),t=function(){function t(){r(this,t),this._keyStr="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789+/="}return e(t,[{key:"encode",value:function(r){var e="",t=void 0,o=void 0,n=void 0,i=void 0,a=void 0,d=void 0,h=void 0,c=0;for(r=this._utf8_encode(r);c<r.length;)i=(t=r.charCodeAt(c++))>>2,a=(3&t)<<4|(o=r.charCodeAt(c++))>>4,d=(15&o)<<2|(n=r.charCodeAt(c++))>>6,h=63&n,isNaN(o)?d=h=64:isNaN(n)&&(h=64),e=e+this._keyStr.charAt(i)+this._keyStr.charAt(a)+this._keyStr.charAt(d)+this._keyStr.charAt(h);return e}},{key:"decode",value:function(r){var e="",t=void 0,o=void 0,n=void 0,i=void 0,a=void 0,d=void 0,h=0;for(r=r.replace(/[^A-Za-z0-9\+\/\=]/g,"");h<r.length;)t=this._keyStr.indexOf(r.charAt(h++))<<2|(i=this._keyStr.indexOf(r.charAt(h++)))>>4,o=(15&i)<<4|(a=this._keyStr.indexOf(r.charAt(h++)))>>2,n=(3&a)<<6|(d=this._keyStr.indexOf(r.charAt(h++))),e+=String.fromCharCode(t),64!=a&&(e+=String.fromCharCode(o)),64!=d&&(e+=String.fromCharCode(n));return e=this._utf8_decode(e)}},{key:"_utf8_encode",value:function(r){var e="";r=r.replace(/\r\n/g,"\n");for(var t=0;t<r.length;t++){var o=r.charCodeAt(t);o<128?e+=String.fromCharCode(o):o>127&&o<2048?(e+=String.fromCharCode(o>>6|192),e+=String.fromCharCode(63&o|128)):(e+=String.fromCharCode(o>>12|224),e+=String.fromCharCode(o>>6&63|128),e+=String.fromCharCode(63&o|128))}return e}},{key:"_utf8_decode",value:function(r){var e="",t=0,o=void 0,n=void 0,i=void 0;for(o=n=0;t<r.length;)(o=r.charCodeAt(t))<128?(e+=String.fromCharCode(o),t++):o>191&&o<224?(n=r.charCodeAt(t+1),e+=String.fromCharCode((31&o)<<6|63&n),t+=2):(n=r.charCodeAt(t+1),i=r.charCodeAt(t+2),e+=String.fromCharCode((15&o)<<12|(63&n)<<6|63&i),t+=3);return e}}]),t}();exports.default=t;
},{isPage:false,isComponent:false,currentFile:'pages/h5_wv/bridge/websocket_sdk/base64.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/h5_wv/bridge/websocket_sdk/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e,t){if(!(e instanceof t))throw new TypeError("Cannot call a class as a function")}Object.defineProperty(exports,"__esModule",{value:!0});var t=function(){function e(e,t){for(var n=0;n<t.length;n++){var s=t[n];s.enumerable=s.enumerable||!1,s.configurable=!0,"value"in s&&(s.writable=!0),Object.defineProperty(e,s.key,s)}}return function(t,n,s){return n&&e(t.prototype,n),s&&e(t,s),t}}(),n=function(e){return e&&e.__esModule?e:{default:e}}(require("./base64")),s=require("../../../../common/timer-manage.js"),o=new n.default,c=function(){function n(t){var s=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};e(this,n),this.url=t,this.isReconnecting=!1,this.socketOpen=!1,this.reconnectAttempts=0,this.maxReconnectAttempts=s.maxReconnectAttempts||6,this.reconnectInterval=s.reconnectInterval||1e3,this.heartbeatInterval=s.heartbeatInterval||2e3,this.heartbeatTimer=null,this.socketTask=null,this.lock=!0,this.initSocket()}return t(n,[{key:"initSocket",value:function(){var e=this;this.lock=!1,this.socketTask=wx.connectSocket({url:this.url,success:function(){e.isReconnecting=!0},fail:function(e){console.error("[ws] 连接失败 ",e)}}),this.socketTask.onOpen(function(){console.warn("[ws] 连接成功 [",e.url,"]"),e.isReconnecting=!1,e.socketOpen=!0,e.reconnectAttempts=0,e.sendMessage({type:"1"}),e.resetHeartbeat(),e.onOpen&&e.onOpen()}),this.socketTask.onMessage(function(t){try{var n=JSON.parse(t.data);n&&3===n.code&&n.data&&(n.data=JSON.parse(o.decode(n.data))),e.onMessage&&e.onMessage(n)}catch(e){console.error("[ws] 消息解析失败",e)}}),this.socketTask.onError(function(t){console.error("[ws] 服务异常",t),e.isReconnecting=!1,e.socketOpen=!1,e.stopHeartbeat(),e.onError&&e.onError(t)}),this.socketTask.onClose(function(t){console.log("[ws] 服务关闭",t),e.isReconnecting=!1,e.socketOpen=!1,e.stopHeartbeat(),e.onClose&&e.onClose(t),t&&t.code&&1e3!==t.code&&e.reconnect()})}},{key:"sendMessage",value:function(e){if(!e.type)return console.error("[ws] 消息类型不能为空");e.data&&(e.data=o.encode(JSON.stringify(e.data))),this.socketOpen&&this.socketTask.send({data:JSON.stringify(e),success:function(){console.log("[ws] 成功发送消息",e)},fail:function(e){console.error("[ws] 发送消息失败",e)}})}},{key:"close",value:function(e){var t=this;this.lock=!0,this.stopHeartbeat(),this.sendMessage({type:"3"}),this.socketTask.close({success:function(){t.socketOpen=!1,console.log("[ws] 成功关闭连接"),e&&e()},fail:function(e){t.socketOpen=!0,console.log("[ws] 关闭连接失败",e)}})}},{key:"reconnect",value:function(){var e=this;this.reconnectTimer&&(0,s.stopTimeout)(this.reconnectTimer),this.isReconnecting||this.lock||(this.isReconnecting=!1,this.reconnectAttempts<this.maxReconnectAttempts?(this.reconnectAttempts++,console.log("[ws] 断线重连... ("+this.reconnectAttempts+"/"+this.maxReconnectAttempts+")"),this.reconnectTimer=(0,s.createTimeout)(function(){e.initSocket()},this.reconnectInterval)):console.error("[ws] 重连失败，达到最大重连次数"))}},{key:"startHeartbeat",value:function(){var e=this;this.heartbeatTimer=(0,s.createInterval)(function(){e.socketOpen&&e.sendMessage({type:"1"})},this.heartbeatInterval)}},{key:"stopHeartbeat",value:function(){this.heartbeatTimer&&((0,s.stopInterval)(this.heartbeatTimer),this.heartbeatTimer=null)}},{key:"resetHeartbeat",value:function(){this.stopHeartbeat(),this.startHeartbeat()}},{key:"setOnMessageCallback",value:function(e){this.onMessage=e}},{key:"setOnOpenCallback",value:function(e){this.onOpen=e}},{key:"setOnErrorCallback",value:function(e){this.onError=e}},{key:"setOnCloseCallback",value:function(e){this.onClose=e}}]),n}();exports.default=c;
},{isPage:false,isComponent:false,currentFile:'pages/h5_wv/bridge/websocket_sdk/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/h5_wv/bridge/websocket_sdk/page.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){return e&&e.__esModule?e:{default:e}}Object.defineProperty(exports,"__esModule",{value:!0});var t=Object.assign||function(e){for(var t=1;t<arguments.length;t++){var s=arguments[t];for(var n in s)Object.prototype.hasOwnProperty.call(s,n)&&(e[n]=s[n])}return e},s=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var s in e)Object.prototype.hasOwnProperty.call(e,s)&&(t[s]=e[s]);return t.default=e,t}(require("@base/cookie")),n=require("./url.js"),a=e(require("../../../../api/JDReport/JDReport.js")),o=require("../../../../common/fe_report/drasdk"),i=e(require("./index.js")),r=["contact","share","getPhoneNumber","launchApp","openSetting","feedback","callApi"];exports.default={data:{ws_show:!1,ws_regBtnList:[],ws_safe_top:0,ws_isDebug:!1},lifecycle:{onLoad:function(e){console.log("[wx-webview] onload",e),this.needSocketSDK=!0,this.ws_timer={},this.ws_regBtnParams={},this.sysInfo=getApp().systemInfo,this.data.ws_safe_top=this.sysInfo.screenHeight-this.sysInfo.safeArea.height;var t=s.get("wq_unionid")||"null",n=this.ws_generateRandomString(),a=t+"-"+this.sysInfo.model.replace(/[^a-zA-Z0-9]/g,"")+"-"+n;this.ws_uid=e.wx_sdk_uid||a,this.ws_url_apend(),this.ws_debugFn(),"1"===e.wx_sdk_beta&&(this.ws_isBeta=!0),this.data.url=e.url||(e.encode_url?decodeURIComponent(e.encode_url):""),console.log("[ws]",e),console.warn("[ws] link",this.data.url),getApp&&getApp().event.on("h5_wv_bridge_event",this.ws_sendEvent)},onShow:function(){this.ws_sdkServer()},onHide:function(){this.ws_close()},onUnload:function(){console.log("[wx-webview] onUnload"),this.ws_close(),getApp&&getApp().event.off("h5_wv_bridge_event",this.ws_sendEvent)},onWebLoad:function(e){this.ws_setCoverViewShow()},onWebError:function(e){this.ws_coverViewHide(),this.ws_close()}},methods:{ws_callH5SendBtns:function(){this.ws_wxSend({eventId:"mini_call_btn_"+this.ws_uid})},ws_close:function(e){this.ws_coverViewHide(),this.ws_timer.pingTimer&&this.$clearTimeout(this.ws_timer.pingTimer),this.socket&&this.socket.close(e)},ws_generateRandomString:function(){return(new Date).getTime().toString(36).substr(4,6)+Math.random().toString(36).substr(2,4)},ws_url_apend:function(){var e={wx_sdk_uid:this.ws_uid};this.ws_isDebug&&(e.wx_sdk_debug="1"),this.ws_isBeta&&(e.wx_sdk_beta="1",e.wx_sdk_debug="1"),this.data.url=(0,n.appendUrlParams)(this.data.url,e)},ws_canIUseOpenType:function(e){return wx.canIUse("button.open-type."+e)},ws_sdkButtonTap:function(e){var s=this,n=e.target&&e.target.dataset&&e.target.dataset.id,i=e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.id,d=n||i,c=this.data.ws_regBtnList.filter(function(e){return e.regId===d}),w=c.length&&c[0].params||null;this.ws_regBtnParams[d]=w;var l=c[0]||{},u=l.openType||"",_=l.apiName,p=l.apiParams||{},g=l.eventName||"",h=l.eventParams||{};console.log("[brige button] tap",d,u,_,g);var m=a.default.init();if(this.ws_sdkButtonTapLog("click",m,l),(0,o.draCustomInitReport)({opId:11}),r.includes(u))if("callApi"===u&&_)if(wx.canIUse(_)){var v=t({},p,{success:function(t){s.ws_wxSend({type:"button",eventId:"mini_button_tap",regId:d,data:{code:0,data:t,event:e,errMsg:"tap button callapi ok"}}),s.ws_sdkButtonTapLog("exposure",m,l,!0)},fail:function(e){s.ws_wxSend({type:"button",eventId:"mini_button_tap",regId:d,data:{code:1001,errMsg:e.message,error:e}}),s.ws_sdkButtonTapLog("exposure",m,l,!1),(0,o.draCustomErrorReport)({opId:11,code:1001,openType:u,reg:l,url:s.data.url})}});console.log("[ws] button 调用api",_,v),wx[_](v)}else this.ws_wxSend({type:"button",eventId:"mini_button_tap",regId:d,data:{code:-1,event:e,errMsg:_+" api 微信不支持"}}),this.ws_sdkButtonTapLog("exposure",m,l,!1),(0,o.draCustomErrorReport)({opId:11,code:-2,openType:u,apiName:_,reg:l,url:this.data.url});else this.ws_wxSend({type:"button",eventId:"mini_button_tap",regId:d,data:{code:0,event:e,errMsg:"用户点击了[cover]按钮"}}),this.ws_sdkButtonTapLog("exposure",m,l,!0);else this.ws_wxSend({type:"button",eventId:"mini_button_tap",regId:d,data:{code:-1,event:e,errMsg:u+" openType 类型不支持"}}),this.ws_sdkButtonTapLog("exposure",m,l,!1),(0,o.draCustomErrorReport)({opId:11,code:-1,openType:u,reg:l,url:this.data.url});g&&getApp&&getApp().event.emit(g,h)},ws_sdkButtonTapLog:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"click",t=arguments[1],s=arguments[2],n=arguments.length>3&&void 0!==arguments[3]&&arguments[3],a="click"===e?"W_jdgwxcx_webview_cover":"W_jdgwxcx_webview_"+(n?"coverSuc":"coverFai");t&&t[e]({eid:a,eparam:JSON.stringify({url:this.data.url.split("?")[0]||"-100",opType:s.openType||"-100"}),pageId:"W_jdgwxcx_webview"})},ws_getRegParamsById:function(e){return this.ws_regBtnParams[e]||null},ws_debugFn:function(){var e=this;this.ws_isDebug=this.sysInfo.enableDebug,this.ws_isDebug&&(this.setData({ws_isDebug:!0}),console.warn("[wx-webview] 开启debug"),wx.showToast({title:"[ws] debug",icon:"none"}),this.ws_timer.debugTimer=this.$setTimeout(function(){console.warn("[ws] debug ws_show",e.data.ws_show),console.table(e.data.ws_regBtnList,e.ws_regBtnParams)},5e3))},ws_coverViewHide:function(){this.setData({ws_show:!1})},ws_sdkServer:function(){var e=this,s=this.sysInfo.platform,n=this.sysInfo.SDKVersion,a=this.sysInfo.version,r=getApp().version,d=this.sysInfo.system||"",c=this.ws_uid+"_mini";console.log("[ws] sdk连接",c);var w=this.data.url||"",l="?url="+encodeURIComponent(w.split("?")[0])+"&platform="+s+"&sdkVersion="+n+"&wxVersion="+a+"&jgVersion="+r+"&system="+d.replace(/\s+/g,"");console.warn("[ws] link",w,l);var u=this.ws_isBeta?"wss://beta-mini-chat-room.jd.com/mini/":"wss://mini-chat-room.jd.com/mini/";if((0,o.draCustomInitReport)({opId:99}),w){var _=u+c+l;this.socket=new i.default(_,{maxReconnectAttempts:2,reconnectInterval:1e3,heartbeatInterval:2e3}),this.socket.setOnErrorCallback(function(t){console.warn("[mini] 连接异常:",e.ws_uid),console.warn(t),e.connected=!1,e.ws_needCallH5Flag=!0,e.ws_coverViewHide(),e.ws_isDebug&&wx.showToast({title:"[mini] 连接异常"+e.ws_uid,icon:"none"}),(0,o.draCustomErrorReport)({opId:99,id:e.ws_uid,type:"onError",error:t,url:e.data.url.split("?")[0]||"-100"})}),this.socket.setOnCloseCallback(function(t){e.connected=!1,e.ws_needCallH5Flag=!0,e.ws_coverViewHide(),console.warn("[mini] 连接关闭:",e.ws_uid),e.ws_isDebug&&wx.showToast({title:"[mini] 连接关闭"+e.ws_uid,icon:"none"}),t&&1e3!==t.code&&(0,o.draCustomErrorReport)({opId:99,id:e.ws_uid,type:"onClose",error:t,url:e.data.url.split("?")[0]||"-100"})}),this.socket.setOnOpenCallback(function(t){e.connected=!0,e.ws_needCallH5Flag=!0,console.warn("[mini] 连接成功:",e.ws_uid),e.ws_isBeta&&wx.showToast({title:"[mini] 连接成功"+e.ws_uid,icon:"none"})}),this.socket.setOnMessageCallback(function(s){if(s.code&&2===s.code&&(console.warn("[mini] h5 心跳:",e.data.ws_show,e.data.ws_regBtnList.length),e.connected=!0,e.ws_restartPingTimer(),e.ws_needCallH5Flag&&(e.ws_callH5SendBtns(),e.ws_needCallH5Flag=!1)),s.code&&4===s.code&&(console.warn("[mini] h5 断开:",s.message),e.connected=!1,e.ws_needCallH5Flag=!0,e.ws_coverViewHide()),s.code&&3===s.code){e.connected=!0;var n=s.data;try{if("close"===n.type&&e.ws_coverViewHide(),"button"===n.type){var a=n.data||[];e.setData({ws_regBtnList:a,ws_show:a.length>0})}if("api"===n.type){var i=n.data||{},r=i.params||{},d=i.apiName||"",c=i.apiId||"";if(d)try{if((0,o.draCustomInitReport)({opId:12}),wx.canIUse(""+i.apiName)){var w=t({},r,{success:function(t){e.ws_wxSend({type:"api",eventId:"mini_call_api",apiId:c,apiName:d,data:{code:0,data:t,errMsg:"ok"}})},fail:function(t){e.ws_wxSend({type:"api",eventId:"mini_call_api",apiId:c,apiName:d,data:{code:1001,errMsg:t.message,error:t}}),(0,o.draCustomErrorReport)({opId:12,code:1001,apiName:d,url:e.data.url,params:w,e:t})}});console.log("[ws] 调用api",d,w),wx[d](w)}else e.ws_wxSend({type:"api",eventId:"mini_call_api",apiId:c,apiName:d,data:{code:1002,errMsg:"[wx.canIUse]api不支持"}}),(0,o.draCustomErrorReport)({opId:12,code:1002,apiName:d,url:e.data.url,params:params})}catch(t){e.ws_wxSend({type:"api",eventId:"mini_call_api",apiId:c,apiName:d,data:{code:1e3,errMsg:t.message}}),(0,o.draCustomErrorReport)({opId:12,code:1e3,apiName:d,url:e.data.url,params:params})}}if(n.data&&n.data.eventName){var l=n.data.eventName,u=n.data.eventParams||{};console.log("[mini] eventName",l,u),getApp&&getApp().event.emit(l,u)}}catch(e){console.error("[ws] 收到bridge",e)}}console.log("[wx_sdk] 收到:",s)})}else(0,o.draCustomErrorReport)({opId:99,type:"init",id:this.ws_uid,data:this.data})},ws_wxSend:function(e){var t={type:"2",data:e};this.connected&&this.socket.sendMessage(t)},ws_setCoverViewShow:function(){this.setData({ws_show:!0}),this.ws_needCallH5Flag=!0},ws_handleContact:function(e){console.log("contact")},ws_handlePhoneNumber:function(e){console.log("ws_handlePhoneNumber")},ws_handleChooseAvatar:function(e){console.log("ws_handleChooseAvatar")},ws_sendBtnSuccess:function(e,t){var s=t.target&&t.target.dataset&&t.target.dataset.id,n=t.currentTarget&&t.currentTarget.dataset&&t.currentTarget.dataset.id,a=s||n;console.log("ws_sendBtnSuccess",a,e),this.ws_wxSend({type:"button",regId:a,eventId:"mini_button_tap",data:{code:0,event:t,errMsg:"ok"}})},ws_sendEvent:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.warn("[ws] ws_sendEvent",e),this.ws_wxSend({eventId:"mini_event_on",data:{code:0,data:e,errMsg:"ok"}})},ws_handleError:function(e){var t=e.detail.errMsg,s=e.target&&e.target.dataset&&e.target.dataset.id,n=e.currentTarget&&e.currentTarget.dataset&&e.currentTarget.dataset.id,a=s||n;this.ws_wxSend({type:"button",regId:a,eventId:"mini_button_tap",data:{code:-1,event:e,errMsg:t}})},ws_restartPingTimer:function(){var e=this;this.ws_timer.pingTimer&&this.$clearTimeout(this.ws_timer.pingTimer),this.ws_timer.pingTimer=this.$setTimeout(function(){e.ws_close(function(){e.socket.socketOpen||e.ws_sdkServer()})},4e3)}}};
},{isPage:false,isComponent:false,currentFile:'pages/h5_wv/bridge/websocket_sdk/page.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/h5_wv/bridge/websocket_sdk/url.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var r=function(){function r(r,e){var t=[],n=!0,o=!1,i=void 0;try{for(var a,u=r[Symbol.iterator]();!(n=(a=u.next()).done)&&(t.push(a.value),!e||t.length!==e);n=!0);}catch(r){o=!0,i=r}finally{try{!n&&u.return&&u.return()}finally{if(o)throw i}}return t}return function(e,t){if(Array.isArray(e))return e;if(Symbol.iterator in Object(e))return r(e,t);throw new TypeError("Invalid attempt to destructure non-iterable instance")}}();exports.appendUrlParams=function(e,t){var n=e.split("?"),o=r(n,2),i=o[0],a=o[1],u=a?a.split("&").reduce(function(e,t){var n=t.split("="),o=r(n,2),i=o[0],a=o[1];return e[decodeURIComponent(i)]=decodeURIComponent(a),e},{}):{};for(var c in t)t.hasOwnProperty(c)&&(u[c]=t[c]);return i+"?"+Object.keys(u).map(function(r){return encodeURIComponent(r)+"="+encodeURIComponent(u[r])}).join("&")};
},{isPage:false,isComponent:false,currentFile:'pages/h5_wv/bridge/websocket_sdk/url.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("pages/h5_wv/qrcode/model.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.LinkList=function(){return new Promise(function(e,o){var t="https://storage.360buyimg.com/miniprogram-platform/configure-lowcode-platform-node/prod/json/prod/a443644a-f35b-4ef2-bce1-96b5863932d6.json?_t="+(new Date).getTime();wx.$.request.get({url:t}).then(function(o){var t=o.body;e(t)},function(o){e({})})})};
},{isPage:false,isComponent:false,currentFile:'pages/h5_wv/qrcode/model.js'});$gwx58_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_0 || [];
function gz$gwx58_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_0=true;
var x=['./pages/h5_wv/act/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_0_1()
var oB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/act/index.wxml'] = [$gwx58_XC_0, './pages/h5_wv/act/index.wxml'];else __wxAppCode__['pages/h5_wv/act/index.wxml'] = $gwx58_XC_0( './pages/h5_wv/act/index.wxml' );
	;__wxRoute = "pages/h5_wv/act/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/act/index.js";define("pages/h5_wv/act/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/act/index.js'});require("pages/h5_wv/act/index.js");$gwx58_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_1 || [];
function gz$gwx58_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_1=true;
var x=['./pages/h5_wv/activity/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_1_1()
var oD=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
oD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/activity/index.wxml'] = [$gwx58_XC_1, './pages/h5_wv/activity/index.wxml'];else __wxAppCode__['pages/h5_wv/activity/index.wxml'] = $gwx58_XC_1( './pages/h5_wv/activity/index.wxml' );
	;__wxRoute = "pages/h5_wv/activity/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/activity/index.js";define("pages/h5_wv/activity/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/activity/index.js'});require("pages/h5_wv/activity/index.js");$gwx58_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_2 || [];
function gz$gwx58_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'idx'])
Z([3,'btn'])
Z([[7],[3,'ws_regBtnList']])
Z([3,'regId'])
Z([[7],[3,'ws_show']])
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_2=true;
var x=['./pages/h5_wv/bridge/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_2_1()
var cF=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
var hG=_v()
_(r,hG)
var oH=function(oJ,cI,lK,gg){
var tM=_v()
_(lK,tM)
if(_oz(z,4,oJ,cI,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
return lK
}
hG.wxXCkey=2
_2z(z,2,oH,e,s,gg,hG,'btn','idx','regId')
cF.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/bridge/index.wxml'] = [$gwx58_XC_2, './pages/h5_wv/bridge/index.wxml'];else __wxAppCode__['pages/h5_wv/bridge/index.wxml'] = $gwx58_XC_2( './pages/h5_wv/bridge/index.wxml' );
	;__wxRoute = "pages/h5_wv/bridge/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/bridge/index.js";define("pages/h5_wv/bridge/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function o(o){return o&&o.__esModule?o:{default:o}}var e=require("../../../bases/page.js"),a=o(require("../../h5/page")),l=o(require("./websocket_sdk/page.js")),n={};a.default.data=Object.assign({},l.default.data,a.default.data),n.onLoad=a.default.onLoad,n.onShow=a.default.onShow,n.onHide=a.default.onHide,n.onUnload=a.default.onUnload,n.onWebLoad=a.default.onWebLoad,n.onWebError=a.default.onWebError,new e.JDPage(Object.assign({},l.default.methods,a.default,{onLoad:function(o){l.default.lifecycle.onLoad.call(this,o),n.onLoad.call(this,o)},onShow:function(){l.default.lifecycle.onShow.call(this),n.onShow.call(this)},onHide:function(){l.default.lifecycle.onHide.call(this),n.onHide.call(this)},onUnload:function(){l.default.lifecycle.onUnload.call(this),n.onUnload.call(this)},onWebLoad:function(o){l.default.lifecycle.onWebLoad.call(this,o),n.onWebLoad.call(this,o)},onWebError:function(o){l.default.methods.onWebError.call(this,o),n.onWebError.call(this,o)}}));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/bridge/index.js'});require("pages/h5_wv/bridge/index.js");$gwx58_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_3 || [];
function gz$gwx58_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_3=true;
var x=['./pages/h5_wv/cube/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_3_1()
var bO=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
bO.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/cube/index.wxml'] = [$gwx58_XC_3, './pages/h5_wv/cube/index.wxml'];else __wxAppCode__['pages/h5_wv/cube/index.wxml'] = $gwx58_XC_3( './pages/h5_wv/cube/index.wxml' );
	;__wxRoute = "pages/h5_wv/cube/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/cube/index.js";define("pages/h5_wv/cube/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/cube/index.js'});require("pages/h5_wv/cube/index.js");$gwx58_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_4 || [];
function gz$gwx58_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_4=true;
var x=['./pages/h5_wv/events/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_4_1()
var xQ=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
xQ.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/events/index.wxml'] = [$gwx58_XC_4, './pages/h5_wv/events/index.wxml'];else __wxAppCode__['pages/h5_wv/events/index.wxml'] = $gwx58_XC_4( './pages/h5_wv/events/index.wxml' );
	;__wxRoute = "pages/h5_wv/events/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/events/index.js";define("pages/h5_wv/events/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/events/index.js'});require("pages/h5_wv/events/index.js");$gwx58_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_5 || [];
function gz$gwx58_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_5=true;
var x=['./pages/h5_wv/hdcp/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_5_1()
var fS=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
fS.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/hdcp/index.wxml'] = [$gwx58_XC_5, './pages/h5_wv/hdcp/index.wxml'];else __wxAppCode__['pages/h5_wv/hdcp/index.wxml'] = $gwx58_XC_5( './pages/h5_wv/hdcp/index.wxml' );
	;__wxRoute = "pages/h5_wv/hdcp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/hdcp/index.js";define("pages/h5_wv/hdcp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/hdcp/index.js'});require("pages/h5_wv/hdcp/index.js");$gwx58_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_6 || [];
function gz$gwx58_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_6=true;
var x=['./pages/h5_wv/mjcx/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_6_1()
var hU=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
hU.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/mjcx/index.wxml'] = [$gwx58_XC_6, './pages/h5_wv/mjcx/index.wxml'];else __wxAppCode__['pages/h5_wv/mjcx/index.wxml'] = $gwx58_XC_6( './pages/h5_wv/mjcx/index.wxml' );
	;__wxRoute = "pages/h5_wv/mjcx/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/mjcx/index.js";define("pages/h5_wv/mjcx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/mjcx/index.js'});require("pages/h5_wv/mjcx/index.js");$gwx58_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_7 || [];
function gz$gwx58_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_7=true;
var x=['./pages/h5_wv/mjgj/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_7_1()
var cW=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
cW.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/mjgj/index.wxml'] = [$gwx58_XC_7, './pages/h5_wv/mjgj/index.wxml'];else __wxAppCode__['pages/h5_wv/mjgj/index.wxml'] = $gwx58_XC_7( './pages/h5_wv/mjgj/index.wxml' );
	;__wxRoute = "pages/h5_wv/mjgj/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/mjgj/index.js";define("pages/h5_wv/mjgj/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/mjgj/index.js'});require("pages/h5_wv/mjgj/index.js");$gwx58_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_8 || [];
function gz$gwx58_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_8=true;
var x=['./pages/h5_wv/promote/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_8_1()
var lY=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
lY.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/promote/index.wxml'] = [$gwx58_XC_8, './pages/h5_wv/promote/index.wxml'];else __wxAppCode__['pages/h5_wv/promote/index.wxml'] = $gwx58_XC_8( './pages/h5_wv/promote/index.wxml' );
	;__wxRoute = "pages/h5_wv/promote/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/promote/index.js";define("pages/h5_wv/promote/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/promote/index.js'});require("pages/h5_wv/promote/index.js");$gwx58_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_9 || [];
function gz$gwx58_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_9=true;
var x=['./pages/h5_wv/ptcx/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_9_1()
var t1=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
t1.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/ptcx/index.wxml'] = [$gwx58_XC_9, './pages/h5_wv/ptcx/index.wxml'];else __wxAppCode__['pages/h5_wv/ptcx/index.wxml'] = $gwx58_XC_9( './pages/h5_wv/ptcx/index.wxml' );
	;__wxRoute = "pages/h5_wv/ptcx/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/ptcx/index.js";define("pages/h5_wv/ptcx/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/ptcx/index.js'});require("pages/h5_wv/ptcx/index.js");$gwx58_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_10 || [];
function gz$gwx58_XC_10_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_10=true;
var x=['./pages/h5_wv/qrcode/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_10_1()
var b3=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
b3.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/qrcode/index.wxml'] = [$gwx58_XC_10, './pages/h5_wv/qrcode/index.wxml'];else __wxAppCode__['pages/h5_wv/qrcode/index.wxml'] = $gwx58_XC_10( './pages/h5_wv/qrcode/index.wxml' );
	;__wxRoute = "pages/h5_wv/qrcode/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/qrcode/index.js";define("pages/h5_wv/qrcode/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";function e(e){if(e&&e.__esModule)return e;var i={};if(null!=e)for(var t in e)Object.prototype.hasOwnProperty.call(e,t)&&(i[t]=e[t]);return i.default=e,i}var i=require("../../../bases/page.js"),t=e(require("../../../common/utils.js")),r=e(require("../../../common/h5jump.js")),o=e(require("../../../common/cookie-v2/cookie.js")),n=e(require("../../../common/fe_report/usability.js")),a=e(require("../../../common/localStorage.js")),s=require("../../../common/url_utils"),l=require("../../../common/biz.js"),c=require("../../../common/global_config"),u=require("../../../config-api"),d=require("@base/url"),h=require("../../../bases/util"),m=require("../../../api/Ptag/report_manager.js"),g=function(e){return e&&e.__esModule?e:{default:e}}(require("../../../api/JDReport/JDReport.js")),p=require("./model"),f={1011:"17078.6.19",1012:"17078.7.36",1013:"17078.8.2"};new i.JDPage({data:{url:"",webUrlCache:null,shareTitle:"",shareSetting:{isset:!1,url:"",rurl:"",title:"",imgurl:"",pageurl:""},isPingouApp:(0,u.isJingXi)(),showErrorTips:!1,isExecShareCb:!1},homePageUrl:(0,u.getHomePage)(),onLoad:function(e){var i=this;console.log("[Webview Options] ",e),console.log("[Webview URL] ",e.url);var t=e.q;if(t){var r=decodeURIComponent(t);r=r+(r.indexOf("?")>0?"&":"?")+"sourceType=wxapp",e.url=r,this.setData({url:r,shareTitle:this.helper.decode(e.shareTitle)});try{(0,p.LinkList)().then(function(t){if(t&&t.list&&t.list.length){var o=t.list.findIndex(function(e){return 0==r.indexOf(e.link)&&e.realLink});o>-1&&i.$goto(t.list[o].realLink+"?"+r.split("?")[1],"redirectTo")}i.otherFunc(e)})}catch(i){this.otherFunc(e)}}},otherFunc:function(e){var i=e.url,t=e.token,r=e.onPageUnload,n=e.pageTitle;"function"==typeof r&&(this.onPageUnload=r),this.data.isPingouApp&&(this.data.webUrlCache={url:i,enterTime:+new Date}),t&&o.setCookie({data:{wxsearch_token:{value:t,maxAge:86400}}}),n&&wx.setNavigationBarTitle({title:this.helper.decode(n)});var a=o.getCookie("wxapp_scene");a&&f[a]&&m.ReportManager.addPtagExposure(f[a]),console.log(a,f[a],"上报ptag日志"),this.weChatBlockListJump(i)},onShow:function(){var e=this.data,i=e.url,t=e.shareSetting,r=void 0===t?{}:t,o=e.isExecShareCb;i?(o&&r.rurl&&(this.$goto((0,h.chooseH5Webview)(r.rurl),{encode_url:encodeURIComponent(r.rurl)},"redirectTo"),this.data.shareSetting.rurl="",this.data.isExecShareCb=!1),1==((0,d.parseUrl)(i).queryObj||{}).isHideShare&&wx.hideShareMenu(),g.default&&g.default.init().pv({pageId:"W_jdgwxcx_webview",pparam:{url:i}})):this.setData({showErrorTips:!0})},onMessage:function(e){for(var i=(e.detail||{}).data,t=void 0===i?[]:i,o=void 0,n=t.length;n>=0;n--)if(t[n]&&t[n].snsset){o=t[n];break}o&&(this.data.shareSetting={isset:!0,url:o.url||"",title:o.title||"",imgurl:o.imgurl||"",rurl:o.rurl||"",pageurl:o.pageurl||""});var a={},s=!1;t.forEach(function(e){for(var i in e)"cookie"==i&&(Object.assign(a,e[i]),s=!0)}),s&&r.updateCookie({cookie:a},{dataType:"json"})},weChatBlockListJump:function(e){var i=wx.getStorageSync("weChatBlockList");console.log("getWeChatBlockList",i);var t=!0,r=!1,o=void 0;try{for(var n,a=i[Symbol.iterator]();!(t=(n=a.next()).done);t=!0){var s=n.value;if(e.includes(s.url)){console.log("type=="+s.type,s.redirctUrl),"h5"===s.type&&this.$goto("/pages/h5/index",{url:s.redirctUrl},{method:"redirectTo"}),"mini"===s.type&&this.$goto(s.redirctUrl,{},{method:"redirectTo"});break}}}catch(e){r=!0,o=e}finally{try{!t&&a.return&&a.return()}finally{if(r)throw o}}},isInValidUrl:function(e,i){(0,c.globalConfigGet)("usability").then(function(t){var r=t.webview,o=void 0===r?{}:r,n=Object.values(o||{}),a=e&&n.some(function(i){return i&&e.includes(i)});i(a)}).catch(function(){return i(!1)})},isBlockedUrl:function(e,i){(0,c.globalConfigGet)("usability").then(function(t){var r=t.webview,o=((void 0===r?{}:r)||{}).errorUrl3,n=void 0===o?"":o,a=e&&n&&e.includes(n);i(a)}).catch(function(){return i(!1)})},onWebLoad:function(e){var i=this;console.log("onWeLoad");var r=e.detail&&e.detail.src;this.weChatBlockListJump(r);var o=this.data.url;if(this.isInValidUrl(r,function(e){e&&i.isBlockedUrl(r,function(e){var i=e?-4:404;n.webviewReport({cgi:o,code:i,msg:r})})}),this.data.isPingouApp&&r){console.log("webview bindload url:",r);var s=!0,l=!1,c=["wq.jd.com/webreport/static/proxy.html","wqs.jd.com/portal/wx/storageBridge2.shtml"];if(["wqs.jd.com/favicon.ico"].forEach(function(e){-1!==r.indexOf(e)&&(s=!1)}),c.forEach(function(e){-1!==r.indexOf(e)&&(l=!0)}),l){var u=r.indexOf("?")>-1&&r.split("?")[1]||"",d=t.querystr(u).query;d._refer?r=d._refer:s=!1}s?this.data.webUrlCache={url:r,enterTime:+new Date}:(this.data.webUrlCache=null,a.remove("PINGOU_URL_HISTORY"))}},onWebError:function(e){var i=e.detail.src;i&&n.webviewReport({cgi:i,code:-1,msg:"webview load error"}),this.data.isPingouApp&&(this.data.webUrlCache=null,a.remove("PINGOU_URL_HISTORY"))},onHide:function(){var e=this.data,i=e.webUrlCache;e.isPingouApp&&i&&(i.leaveTime=+new Date,a.set("PINGOU_URL_HISTORY",i)),(0,l.notifyCartRefresh)()},onUnload:function(e){"function"==typeof this.onPageUnload&&this.onPageUnload(),(0,l.notifyCartRefresh)()},onShareAppMessage:function(e){var i=e.webViewUrl;i=this.removeUnnecessaryParams(i),this.data.isExecShareCb=!1;var t=["open.weixin.qq.com/connect/oauth2/authorize","wqlogin1.jd.com/mlogin/wxv3/LoginRedirect","wqlogin2.jd.com/mlogin/wxv3/LoginRedirect","wq.jd.com/mlogin/wxv3/LoginRedirect","open.show.qq.com/cgi-bin/login_state_auth_redirect","wqlogin1.jd.com/mlogin/h5v1/GetCode","wqlogin2.jd.com/mlogin/h5v1/GetCode","wq.jd.com/mlogin/h5v1/GetCode","wq.jd.com/mlogin/wxv3/login_BJ","plogin.m.jd.com/cgi-bin/ml/risk","plogin.m.jd.com/cgi-bin/ml/bind_risk","plogin.m.jd.com/cgi-bin/ml/sms_risk","plogin.m.jd.com/cgi-bin/ml/voice_risk","plogin.m.jd.com/cgi-bin/ml/resetpwd_risk","plogin.m.jd.com/cgi-bin/ml/jcap_risk","plogin.m.jd.com/cgi-bin/ml/voicecode_reg","plogin.m.jd.com/cgi-bin/ml/unionlogin_addition_verify","ms.jr.jd.com/jrpmobile/btcashier/cashierDeskWap/landingPage"],r=this.data.isPingouApp?"京喜·省钱省心":"京东购物·多快好省";if(t.some(function(e){return i.indexOf(e)>=0}))return n.umpBiz({bizid:1002,operation:8,result:1,message:getApp().appId}),{title:r,path:this.homePageUrl,success:function(e){wx.showToast({title:"转发成功",icon:"success"})},fail:function(){}};var o=this.judgeUrlIsRight(i),a=this.judgeSpecialUrl(i);if(this.data.shareSetting.isset&&o||a.isDreamShoppingOrder){var s=this,l=this.data.shareSetting.rurl,c=this.data.shareSetting.url;c=this.removeUnnecessaryParams(c);var u={title:a.title||this.data.shareSetting.title||this.data.shareTitle||r,path:this.homePageUrl+"?open_url="+encodeURIComponent(a.url||c||i),success:function(e){l?s.$goto((0,h.chooseH5Webview)(l),{encode_url:encodeURIComponent(l)},"redirectTo"):wx.showToast({title:"转发成功",icon:"success"})},fail:function(){}};return a.isDreamShoppingOrder&&a.imageUrl&&(u.imageUrl=a.imageUrl),this.data.shareSetting.imgurl&&(u.imageUrl=this.data.shareSetting.imgurl),l&&(this.data.isExecShareCb=!0),u}var d={title:a.title||this.data.shareTitle||r,path:this.homePageUrl+"?open_url="+encodeURIComponent(a.url||i),success:function(e){wx.showToast({title:"转发成功",icon:"success"})},fail:function(){}};return a.imageUrl&&(d.imageUrl=a.imageUrl),d},judgeUrlIsRight:function(e){var i=this.data.shareSetting.pageurl;return!!e&&(!!i&&(e.indexOf("?")>-1&&(e=e.split("?")[0]),e.indexOf("#")>-1&&(e=e.split("#")[0]),i.indexOf("?")>-1&&(i=i.split("?")[0]),i.indexOf("#")>-1&&(i=i.split("#")[0]),e===i))},judgeSpecialUrl:function(e){var i=e;if(!e)return{url:"",title:""};if(e.indexOf("?")>-1&&(e=e.split("?")[0]),e.indexOf("#")>-1&&(e=e.split("#")[0]),e.indexOf("train.m.jd.com")>=0)return{url:"https://train.m.jd.com",title:"京东火车票，光速抢票，助力出行！"};if(e.indexOf("oilcard.m.jd.com")>=0)return{url:"https://oilcard.m.jd.com/sinopec/sinoPecCardList.action?wxapp_type=1",title:""};if(i.indexOf("wqs.jd.com/order/n_detail_v2.shtml?dreamShoppingInfo=")>=0){var t=new RegExp("([?&])dreamShoppingInfo=([^&]*)(&|$)","i"),r=i.match(t);if(null!=r)try{return r=JSON.parse(decodeURIComponent(r[2])),{isDreamShoppingOrder:!0,url:"https://wqitem.jd.com/item/view?sku="+r.sku,title:r.title,imageUrl:r.image}}catch(e){console.log("解析url的参数dreamShoppingInfo出错",e)}}else if(e.indexOf("m-jiaofei.jd.com")>=0)return{title:"生活缴费|水电煤宽带固话有线电视费",url:"https://m-jiaofei.jd.com/index.html?sk=63",imageUrl:"https://img11.360buyimg.com/jdphoto/s400x320_jfs/t27094/107/1231465374/21852/63d80305/5bc4540cN65109b70.jpg"};return{url:"",title:""}},removeUnnecessaryParams:function(e){return e?(e=(0,s.removeUrlParam)(e,"cookie"),e=(0,s.removeUrlParam)(e,"sens"),e=(0,s.removeUrlParam)(e,"wxappSeries")):""},goBack:function(){wx.navigateBack()}});
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/qrcode/index.js'});require("pages/h5_wv/qrcode/index.js");$gwx58_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_11 || [];
function gz$gwx58_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_11=true;
var x=['./pages/h5_wv/sjcp/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_11_1()
var x5=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
x5.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/sjcp/index.wxml'] = [$gwx58_XC_11, './pages/h5_wv/sjcp/index.wxml'];else __wxAppCode__['pages/h5_wv/sjcp/index.wxml'] = $gwx58_XC_11( './pages/h5_wv/sjcp/index.wxml' );
	;__wxRoute = "pages/h5_wv/sjcp/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/sjcp/index.js";define("pages/h5_wv/sjcp/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/sjcp/index.js'});require("pages/h5_wv/sjcp/index.js");$gwx58_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_12 || [];
function gz$gwx58_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_12=true;
var x=['./pages/h5_wv/sns/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_12_1()
var f7=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
f7.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/sns/index.wxml'] = [$gwx58_XC_12, './pages/h5_wv/sns/index.wxml'];else __wxAppCode__['pages/h5_wv/sns/index.wxml'] = $gwx58_XC_12( './pages/h5_wv/sns/index.wxml' );
	;__wxRoute = "pages/h5_wv/sns/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/sns/index.js";define("pages/h5_wv/sns/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/sns/index.js'});require("pages/h5_wv/sns/index.js");$gwx58_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_13 || [];
function gz$gwx58_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_13=true;
var x=['./pages/h5_wv/ttt/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_13_1()
var h9=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
h9.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/ttt/index.wxml'] = [$gwx58_XC_13, './pages/h5_wv/ttt/index.wxml'];else __wxAppCode__['pages/h5_wv/ttt/index.wxml'] = $gwx58_XC_13( './pages/h5_wv/ttt/index.wxml' );
	;__wxRoute = "pages/h5_wv/ttt/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/ttt/index.js";define("pages/h5_wv/ttt/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/ttt/index.js'});require("pages/h5_wv/ttt/index.js");$gwx58_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx58_XC_14 || [];
function gz$gwx58_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx58_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx58_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx58_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx58_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx58_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx58_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx58_XC_14=true;
var x=['./pages/h5_wv/ywyy/index.wxml','../../h5/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx58_XC_14_1()
var cAB=e_[x[0]].j
_ic(x[1],e_,x[0],e,s,r,gg);
cAB.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[x[1]]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx58_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx58_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['pages/h5_wv/ywyy/index.wxml'] = [$gwx58_XC_14, './pages/h5_wv/ywyy/index.wxml'];else __wxAppCode__['pages/h5_wv/ywyy/index.wxml'] = $gwx58_XC_14( './pages/h5_wv/ywyy/index.wxml' );
	;__wxRoute = "pages/h5_wv/ywyy/index";__wxRouteBegin = true;__wxAppCurrentFile__="pages/h5_wv/ywyy/index.js";define("pages/h5_wv/ywyy/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../bases/page.js"),a=function(e){return e&&e.__esModule?e:{default:e}}(require("../../h5/page"));new e.JDPage(Object.assign({},a.default));
},{isPage:true,isComponent:true,currentFile:'pages/h5_wv/ywyy/index.js'});require("pages/h5_wv/ywyy/index.js");