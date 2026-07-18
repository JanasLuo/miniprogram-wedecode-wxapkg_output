var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";	__wxAppCode__['account/account-ext/components/card/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['account/account-ext/components/logout-button/index.json'] = {"component":true,"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['account/account-ext/pages/activate-ok/index.json'] = {"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['account/account-ext/pages/activate/index.json'] = {"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['account/account-ext/pages/bind/index.json'] = {"usingComponents":{"yodaComp":"../../../../sub-extra/yoda/component/yoda/yoda","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"componentPlaceholder":{"yodaComp":"view"}};
		__wxAppCode__['account/account-ext/pages/change-bind-phone/index.json'] = {"usingComponents":{"yodaComp":"../../../../sub-extra/yoda/component/yoda/yoda","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"},"componentPlaceholder":{"yodaComp":"view"}};
		__wxAppCode__['account/account-ext/pages/confirm-phone/index.json'] = {"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['account/account-ext/pages/entry/index.json'] = {"usingComponents":{"card":"../../components/card/index","modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['account/account-ext/pages/secondary-mobile/index.json'] = {"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
		__wxAppCode__['account/account-ext/pages/webview/index.json'] = {"usingComponents":{"modal":"/components/modal/modal","toast":"/components/toast/toast","error":"/components/error/error","skyline-error":"/components/skyline-error/error","loading":"/components/loading/loading","skyline-loading":"/components/skyline-loading/loading","action-sheet":"/components/action_sheet/action_sheet"}};
	;var __WXML_DEP__=__WXML_DEP__||{};/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0 || [];
__WXML_GLOBAL__.ops_set.$gwx0=z;
__WXML_GLOBAL__.ops_init.$gwx0=true;
var nv_require=function(){var nnm={};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
var x=[];if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx0();;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("account/account-ext/login/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectWithoutProperties"),n=require("../../../@babel/runtime/helpers/classCallCheck"),o=require("../../../@babel/runtime/helpers/createClass"),t=require("../../../@babel/runtime/helpers/typeof"),r=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../@babel/runtime/helpers/defineProperty"),a=require("../../../@babel/runtime/helpers/objectSpread2"),c=["action"],u=["action"];Object.defineProperty(exports,"__esModule",{value:!0});var l=require("../../account-core/index.js");require("../../npm/vendor.js");var s,d,g,f,p=function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},n=e.title,o=void 0===n?"提示":n,t=e.content,r=void 0===t?"":t,i=e.showCancel,c=void 0!==i&&i,u=e.cancelText,s=void 0===u?"取消":u,d=e.confirmText,g=void 0===d?"确定":d;return new Promise((function(e,n){wx.showModal(a(a({title:o,content:r||"",showCancel:c},c&&{cancelText:s}),{},{confirmText:g,success:function(n){e(!c||n&&n.confirm)},fail:function(e){n(new l.WxAPIError("wx.showModal",JSON.stringify(e)))}}))}))},h=function(e){return new Promise((function(n,o){wx.navigateTo({url:e,success:n,fail:function(n){o(new l.WxAPIError("wx.navigateTo","url: ".concat(e,", detail: ").concat(JSON.stringify(n))))}})}))},y=(s=0,function(e){if(0===e&&0!==s){var n=s;return s=0,wx.navigateBack({delta:n})}s+=e}),v={login:"login",SMSLogin:"smslogin",cardLogin:"cardlogin",phoneConfirm:"phoneconfirm",secondMobileVerify:"secondMobileVerify",activate:"activate",changeBindPhone:"changebindphone",showCardLogin:"showcardlogin",showCardLoginAck:"showcardloginack",logout:"logout"};!function(e){e.isMine="isMine",e.notMine="notMine",e.loginCurrentAccount="loginCurrentAccount",e.registerNewAccount="registerNewAccount",e.assetBlockNoLogin="assetBlockNoLogin",e.unLoadPage="unLoadPage"}(d||(d={})),function(e){e.register="register"}(g||(g={})),function(e){e.Primary="主流程",e.SecondaryRegistration="确认二次放号注册新账号",e.SuspectedSecondaryYes="疑似二次放号点击是我的账号",e.SuspectedSecondaryNo="疑似二次放号点击不是我的账号",e.unLoadPage="疑似二次放号退出页面"}(f||(f={}));var m,w=i(i(i(i(i(i({},g.register,f.SecondaryRegistration),d.isMine,f.SuspectedSecondaryYes),d.loginCurrentAccount,f.SuspectedSecondaryYes),d.registerNewAccount,f.SuspectedSecondaryNo),d.unLoadPage,f.unLoadPage),"default",f.Primary);!function(e){e.entryPageOnShow="entryPageOnShow",e.click="click",e.gotoSMSPageClick="gotoSMSPageClick",e.allowPhone="allowPhone",e.refusePhone="refusePhone",e.SMSPageOnShow="SMSPageOnShow",e.SMSClick="SMSClick",e.loginClick="loginClick",e.closeCard="closeCard",e.changeBindPageOnShow="changeBindPageOnShow",e.changePhoneGetNewCode="changePhoneGetNewCode",e.changePhoneButtonClick="changePhoneButtonClick"}(m||(m={}));var b,C,S,x,M={"content-type":"application/x-www-form-urlencoded"},k={category:"group"},_={entry:"c_wbb1658t",SMS:"c_cmprix1b",confirmPhone:"c_group_w6o8lhuh",secondaryVerify:"c_group_lgsfa0j8"},P={clickMC:"b_vavlaut5",gotoSMSPageClickMC:"b_40nq94kb",authorizePhoneMV:"b_group_t4rztvpj_mv",riskVerifyMV:"b_group_bvybvo4c_mv",riskVerifyResultMV:"b_group_kp0i2t1y_mv",loginResultMV:"b_group_wseagkdh_mv",getSMSCodeMC:"b_27k309mx",loginClickMC:"b_0yii872k",isMineMC:"b_group_szi232ft_mc",notMineMC:"b_group_l3se5u3r_mc",secondaryVerifyMC:"b_group_tp5pv8yl_mc",secondaryRegisterMV:"b_group_2lb3twxa_mv",secondaryRegisterConfirmMC:"b_group_gdm0oov4_mc",secondaryRegisterCancelMC:"b_group_cxjr4etg_mc",secondaryLoginMV:"b_group_5685n7tx_mv",secondaryLoginConfirmMC:"b_group_4ffw64y0_mc",secondaryLoginCancelMC:"b_group_57cbhd1o_mc",secondaryAssetMV:"b_group_xpsob6hs_mv",denyLoginMV:"b_group_6t3dmcpw_mv",denyLoginMC:"b_group_6t3dmcpw_mc",activeModalMV:"b_group_znp8vhqx_mv",activeModalMC:"b_group_znp8vhqx_mc"};!function(e){e[e.wxMobileLogin=0]="wxMobileLogin",e[e.SMSLogin=1]="SMSLogin"}(b||(b={})),function(e){e.success="成功",e.fail="失败"}(C||(C={})),function(e){e[e.first=0]="first",e[e.second=1]="second"}(S||(S={})),function(e){e.login="登录",e.register="注册",e.other="-999"}(x||(x={}));var L,R,V,T=l.utils,F=T.MtAPIError,B=T.request,O=T.getFingerPrint,q=T.formatUrl,E=T.wxLogin;function I(e){var n=l.config.ucUrls.wxmobilelogin,o=e.loginAfterFirstVerify,t=e.loginAfterSecondaryMobile,r=e.requestCode,i=e.responseCode,a=e.userTicket,c=e.iv,u=e.code,s=e.encryptedData,d=q(n,{loginAfterFirstVerify:o,loginAfterSecondaryMobile:t,requestCode:r,responseCode:i,userTicket:a});return O().then((function(e){return B({url:d,header:M,data:{iv:c,code:u,encryptedData:s,wechatFingerprint:e}})}))}function A(e){var n=l.config.ucUrls.verifylogin;return O().then((function(o){return B({url:n,header:M,data:a(a({},e),{},{wechatFingerprint:o})}).then((function(e){var o=e.error,t=e.user;if(o)throw new F(n,o);var r=t||{},i=r.token,c=r.id,u=r.openId,l=r.openIdCipher,s=r.unionId,d=r.uniqueIdCipher;if(!i||!c)throw new F(n,{code:-2,message:"response data: ".concat(JSON.stringify(e))});var g=u&&l&&s&&a({openId:u,openIdCipher:l,unionId:s},d?{unionIdCipher:d}:{});return a({token:i,userId:c,isSignup:!1},g)}))}))}!function(e){e[e.Locked=403]="Locked",e[e.FirstVerify=101190]="FirstVerify",e[e.SecondVerify=101157]="SecondVerify",e[e.SuspectSecondaryMobile=101159]="SuspectSecondaryMobile",e[e.VerifySecondaryMobile=101285]="VerifySecondaryMobile"}(L||(L={})),function(e){e.Login="登录页面触发",e.Secondary="二次放号页面触发"}(R||(R={})),function(e){e[e.FinanceOrderUnpaid=101203]="FinanceOrderUnpaid",e[e.TaxiOrderUnpaid=101202]="TaxiOrderUnpaid",e[e.UserQuanquanCheckError=101284]="UserQuanquanCheckError"}(V||(V={}));var D=function(e){var n=l.config.ucUrls.logout;return B({url:n,header:M,data:a({unbind_openid:!1},e)})},N=function(e){return void 0===e?x.other:e?x.register:x.login},U={title:"登录",imageSrc:"https://p0.meituan.net/travelcube/da6c05c03bf81aaf5bc026b4b4fe9ce112319.png",imageMode:"aspectFit",wxLoginText:"手机号一键登录",imageStyle:"",wxLoginStyle:"background-image: -webkit-linear-gradient(left top, #FFD100, #FFD100); color: black;border:none",mobileLoginText:"其他手机号登录",mobileLoginStyle:"",titleBarTextColor:"#000000",titleBarBkgColor:"#ffffff",radioColor:"#FFD100",denyLoginText:"暂不登录",denyLoginStyle:"display: inline-flex;"},j={title:"手机号登录/注册",imageSrc:"https://p0.meituan.net/travelcube/da6c05c03bf81aaf5bc026b4b4fe9ce112319.png",imageMode:"aspectFit",imageStyle:"",sendCodeActiveStyle:"color: #4D4D4D;",loginActiveStyle:"background-image: -webkit-linear-gradient(left top, #FFD000, #FFBD00); color: #191919;",mobileLoginText:"登录",mobileLoginStyle:"",titleBarTextColor:"#000000",titleBarBkgColor:"#ffffff",radioColor:"#FFD100"},Y={getNewCodeBtnText:"获取验证码",getNewCodeBtnStyle:"background-image: -webkit-linear-gradient(left top, #FFD000, #FFBD00); color: #222;border:none",sendCodeBtnText:"获取验证码",sendCodeBtnStyle:"color: #FE8C00",changeBtnText:"立即更换",changeBtnStyle:"background-image: -webkit-linear-gradient(left top, #FFD000, #FFBD00); color: #222;border:none"},J={title:"登录美团账号",cardStyle:"z-index: 999999;"},z={style:"color: #999",preText:"我已阅读并同意",separator:"、",protocolList:[{id:"userprotocol",url:"https://rules-center.meituan.com/m/detail/4",text:"美团用户服务协议",style:"color: #FE8C00; display: inline-block"},{id:"privacy",url:"https://fe-config.meituan.com/bm/config/52e8516781g96304jb.html",text:"隐私政策",style:"color: #FE8C00; display: inline-block"}]},K={SMSCodeSent:"验证码已发送",logining:"登录中...",loginParamLoss:"验证信息丢失，请重新发送验证码",illegalPhoneNumber:"手机号输入不正确，请重新输入",illegalSMSCode:"请输入正确的6位验证码",changeBindFail:"换绑失败，请稍后重试",refusePhone:"您已拒绝授权，请重新点击并授权",activeOK:"解锁成功，请继续登录流程"},W={routeConfig:{get loginRoute(){return"".concat(this.sdkRoute,"/entry/index")},get bindRoute(){return"".concat(this.sdkRoute,"/bind/index")},get changeBindPhoneRoute(){return"".concat(this.sdkRoute,"/change-bind-phone/index")},get phoneRoute(){return"".concat(this.sdkRoute,"/confirm-phone/index")},get secondaryVerifyRoute(){return"".concat(this.sdkRoute,"/secondary-mobile/index")},get activateRoute(){return"".concat(this.sdkRoute,"/activate/index")},get activateOkRoute(){return"".concat(this.sdkRoute,"/activate-ok/index")},get webviewRoute(){return"".concat(this.sdkRoute,"/webview/index")},get sdkRoute(){return l.config.sdkRoute},get yodaPageRoute(){return l.config.yodaRoute}},get entryPageOption(){return a(a({},U),l.config.entryPageOption)},get SMSPageOption(){return a(a({},j),l.config.SMSPageOption)},get cardOption(){return a(a({},J),l.config.cardOption)},get changeBindPageOption(){return a(a({},Y),l.config.changeBindPageOption)},get protocolOption(){return a(a({},z),l.config.protocolOption)},get customTips(){return a(a({},K),l.config.customTips)}};function H(e,n,o){return n in e?Object.defineProperty(e,n,{value:o,enumerable:!0,configurable:!0,writable:!0}):e[n]=o,e}function G(e,n,o,r){var i,a=arguments.length,c=a<3?n:null===r?r=Object.getOwnPropertyDescriptor(n,o):r;if("object"===("undefined"==typeof Reflect?"undefined":t(Reflect))&&"function"==typeof Reflect.decorate)c=Reflect.decorate(e,n,o,r);else for(var u=e.length-1;u>=0;u--)(i=e[u])&&(c=(a<3?i(c):a>3?i(n,o,c):i(n,o))||c);return a>3&&c&&Object.defineProperty(n,o,c),c}var Q=l.utils,X=Q.MtAPIError,Z=Q.SDKError,$=Q.asyncErrorReportDecoratorFactory,ee=Q.asyncMethodReportDecoratorFactory,ne=Q.reuseAndRetryDecorator,oe=Q.formatUrl,te=Q.saveLoginData,re=Q.LoginResultTypeEnum,ie=Q.APIReportNameEnum,ae=function(e,n,o){var t=o.value;o.value=function(e){return t.call(this,e).then((function(n){var o=y(0);return e&&e.waitBack&&o instanceof Promise?o.then((function(){return n})):n})).catch((function(n){var o=y(0);if(e&&e.waitBack&&o instanceof Promise)return o.then((function(){throw n}));throw n}))}},ce=function(e,n,o){var t=o.value;o.value=function(e){var n=this;if(e&&e.forceLogin)return t.call(this,e);var o=!0;return wx.showLoading({title:W.customTips.logining}),l.core.silentLogin().catch((function(){return wx.hideLoading(),o=!1,t.call(n,e)})).then((function(r){return o&&wx.hideLoading(),r.token?r:t.call(n,e)}))}},ue=function(){function t(){n(this,t),H(this,"session",void 0),H(this,"loginType",b.wxMobileLogin)}return o(t,[{key:"login",value:function(e){var n=this;return this.session=null==e?void 0:e.session,new Promise((function(o,t){l.modules.event.once(v.login,(function(e){if(n.session=void 0,1===(null==e?void 0:e.status)){var r=e.data;o(r)}else t(null==e?void 0:e.error)}));var r=e||{},i=r.poiid,a=r.specialRiskCode,c=oe(W.routeConfig.loginRoute,{poiid:i,specialRiskCode:a});h(c).catch(t)})).then(te)}},{key:"mobileLoginHandler",value:function(e){return this.loginType=b.SMSLogin,new Promise((function(n,o){l.modules.event.once(v.SMSLogin,(function(e){if(1===(null==e?void 0:e.status)){var t=e.data;n(a(a({},t),{},{type:re.SMSLogin}))}else o(null==e?void 0:e.error)}));var t=oe(W.routeConfig.bindRoute,e);h(t).catch(o)})).then(te)}},{key:"SMSLogin",value:function(e){var n=this,o=e||{},t=o.poiid,r=o.specialRiskCode,i=o.session;this.session=i;var a=l.core.silentLogin().then((function(e){if(!e)throw new Z("openId获取失败");return e.token?e:n.mobileLoginHandler({poiid:t,specialRiskCode:r,openId:e.openId})}));return a.then((function(){i&&(n.session=void 0)})).catch((function(){i&&(n.session=void 0)})),a}},{key:"mobileBindLoginFromEntry",value:function(e){var n=this;return l.core.silentLogin().then((function(o){if(!o)throw new Z("openId获取失败");return o.token?o:o?n.mobileLoginHandler(a({fromEntry:!0,openId:o.openId},e)):void 0}))}},{key:"wxMobileLogin",value:function(n,o){var t=this,r={iv:n.iv,encryptedData:n.encryptedData,code:o};wx.showLoading({title:W.customTips.logining}),this.loginType=b.wxMobileLogin;var i,s=a({cid:_.entry},k),d=I(r).then((function n(o){if(o.data)return o.data;switch(o.error.code){case L.FirstVerify:wx.hideLoading();var d={login_type:b.wxMobileLogin,scene_type:S.first};l.modules.lx&&l.modules.lx.moduleView(P.riskVerifyMV,d,s);var g=t.launchPageYoda(o.error.data.requestCode);return g.catch((function(){l.modules.lx&&l.modules.lx.moduleView(P.riskVerifyResultMV,a(a({},d),{},{result_type:C.fail}),s)})),g.then((function(e){var o=e.requestCode,t=e.responseCode;return wx.showLoading({title:W.customTips.logining}),l.modules.lx&&l.modules.lx.moduleView(P.riskVerifyResultMV,a(a({},d),{},{result_type:C.success}),s),I(a(a({},r),{},{requestCode:o,responseCode:t,loginAfterFirstVerify:!0})).then(n)}));case L.SecondVerify:var f=o.error.data,p=f.requestCode,h=f.userTicket;wx.hideLoading();var y={login_type:b.wxMobileLogin,scene_type:S.second};l.modules.lx&&l.modules.lx.moduleView(P.riskVerifyMV,y,s);var v=t.launchPageYoda(p);return v.catch((function(){l.modules.lx&&l.modules.lx.moduleView(P.riskVerifyResultMV,a(a({},y),{},{result_type:C.fail}),s)})),v.then((function(e){return wx.showLoading({title:W.customTips.logining}),l.modules.lx&&l.modules.lx.moduleView(P.riskVerifyResultMV,a(a({},y),{},{result_type:C.success}),s),A({requestCode:e.requestCode,responseCode:e.responseCode,userTicket:h})}));case L.SuspectSecondaryMobile:var m=o.error.data,w=m.avatar,x=m.username,M=m.userTicket,k=m.mobile;return t.gotoPhoneConfirmPage(a(a({},r),{},{avatar:w,username:x,mobile:k,userTicket:M})).then((function(n){i=n.action;n.action;return e(n,c)}));case L.Locked:return wx.hideLoading(),t.activate({login_type:t.loginType,scene_type:R.Login}).then((function(){return wx.showLoading({title:W.customTips.logining}),I(a({},r))})).then(n);case L.VerifySecondaryMobile:var _=o.error.data,V=_.userTicket,T=_.secondaryRegisterMessage;return t.gotoSecondaryMobilePage({secondaryRegisterMessage:T,userTicket:V}).then((function(n){i=n.action;n.action;return e(n,u)}));default:var F=o.error;throw new X(l.config.ucUrls.wxmobilelogin,F)}})).then((function(e){return a(a({},e),{},{type:re.wxMobileLogin})}));return d.then((function(e){wx.hideLoading();var n=e.isSignup;l.modules.lx&&l.modules.lx.moduleView(P.loginResultMV,{login_type:b.wxMobileLogin,process_type:N(n),result_type:C.success,scene_type:i?w[i]:w.default},s)})).catch((function(e){wx.hideLoading(),e.action&&(i=e.action),l.modules.lx&&l.modules.lx.moduleView(P.loginResultMV,{login_type:b.wxMobileLogin,process_type:x.other,result_type:C.fail,scene_type:i?w[i]:w.default},s)})),d}},{key:"changeBindPhone",value:function(e){var n=this;return this.session=null==e?void 0:e.session,new Promise((function(o,t){l.modules.event.once(v.changeBindPhone,(function(r){if((null==e?void 0:e.session)&&(n.session=void 0),1===r.status){var i=r.data;o(i)}else t(null==r?void 0:r.error)}));var r=W.routeConfig.changeBindPhoneRoute;h(r).catch(t)})).then(te)}},{key:"cardLogin",value:function(e){var n=this;return this.session=null==e?void 0:e.session,new Promise((function(o,r){l.modules.event.once(v.cardLogin,(function(t){if((null==e?void 0:e.session)&&(n.session=void 0),1===t.status){var i=t.data;o(i)}else r(null==t?void 0:t.error)}));var i=2;t.count+=1;var a=t.count;l.modules.event.once(v.showCardLoginAck,(function(e){e===a&&(a=0)})),function e(){l.modules.event.emit(v.showCardLogin,a),setTimeout((function(){a&&(i>0?(i-=1,e()):(l.modules.event.off(v.showCardLoginAck),r(new Z("弹窗未出现"))))}),200)}()})).then(te)}},{key:"logout",value:function(e){return l.core.getAuthInfo().then((function(n){return!n||D(a(a({},e),{},{token:n.token})).then((function(e){return!(!e||!e.result)&&(l.modules.store.remove(l.config.authinfoKey),l.modules.store.remove(l.config.mtinfosKey),!0)}))})).catch((function(){return!1}))}}]),t}();H(ue,"count",0),G([$(ie.login),ee(ie.login),ne,ae,ce],ue.prototype,"login",null),G([$(ie.SMSLogin),ee(ie.SMSLogin),ne,ae],ue.prototype,"SMSLogin",null),G([$(ie.mobileBindLoginFromEntry),ee(ie.mobileBindLoginFromEntry)],ue.prototype,"mobileBindLoginFromEntry",null),G([$(ie.wxMobileLogin),ee(ie.wxMobileLogin)],ue.prototype,"wxMobileLogin",null),G([$(ie.changeBindPhone),ee(ie.changeBindPhone),ne],ue.prototype,"changeBindPhone",null),G([$(ie.cardLogin),ee(ie.cardLogin),ae,ce],ue.prototype,"cardLogin",null),G([$(ie.logout),ee(ie.logout)],ue.prototype,"logout",null);var le=Object.freeze({__proto__:null,EVENT_KEYS:v,LoginProcessTypeMap:w,get LoginTypeEnum(){return b},METRIC_KEYS:{unpaidWxMobileLogin:"unpaidWxMobileLogin"},get PhoneConfirmActionEnum(){return d},get ProcessTypeEnum(){return x},get ResultTypeEnum(){return C},get RiskSceneTypeEnum(){return S},get SecondaryVerifyEnum(){return g},get SessionEvent(){return m},bids:P,cids:_,isSignupToProcessType:N,lxCommonOptions:k,navigateBack:y,navigateTo:h,showModal:p,throttle:function(e){var n=!1;return function(){if(!n){n=!0;for(var o=arguments.length,t=new Array(o),r=0;r<o;r++)t[r]=arguments[r];var i=e.call.apply(e,[this].concat(t));i instanceof Promise?i.then((function(){n=!1})).catch((function(){n=!1})):n=!1}}}});function se(e,n,o,r){var i,a=arguments.length,c=a<3?n:null===r?r=Object.getOwnPropertyDescriptor(n,o):r;if("object"===("undefined"==typeof Reflect?"undefined":t(Reflect))&&"function"==typeof Reflect.decorate)c=Reflect.decorate(e,n,o,r);else for(var u=e.length-1;u>=0;u--)(i=e[u])&&(c=(a<3?i(c):a>3?i(n,o,c):i(n,o))||c);return a>3&&c&&Object.defineProperty(n,o,c),c}var de=l.utils,ge=de.SDKError,fe=de.CanceledError,pe=de.formatUrl,he=de.asyncErrorReportDecoratorFactory,ye=de.asyncMethodReportDecoratorFactory,ve=de.getFingerPrint,me=de.APIReportNameEnum,we=function(){function e(){n(this,e)}return o(e,[{key:"activate",value:function(e){var n=e.login_type,o=e.scene_type,t=a({cid:_.entry},k);return new Promise((function(r,a){l.modules.event.once(v.activate,(function(e){(null==e?void 0:e.status)?r({}):a(null==e?void 0:e.error)})),l.modules.lx&&l.modules.lx.moduleView(P.activeModalMV,{login_type:n,scene_type:o},t),p({showCancel:!0,title:"提示",confirmText:"去解锁",cancelText:"取消",content:"由于您的账号存在异常操作，为确保账号安全，已将账号锁定"}).then((function(r){var c=function(e){var r=e?"去解锁":"取消",a=P.activeModalMC;l.modules.lx&&(l.modules.lx.setTag(k.category,i({},_.entry,{bid:a,login_type:n,scene_type:o,button_name:r})),l.modules.lx.moduleClick(a,{login_type:n,scene_type:o,button_name:r},t))};r?(c(!0),h(pe(W.routeConfig.activateRoute,e)).catch(a)):(c(!1),a(new fe("用户选择取消账号解锁/解冻")))}))}))}},{key:"gotoPhoneConfirmPage",value:function(e){return new Promise((function(n,o){l.modules.event.once(v.phoneConfirm,(function(e){(null==e?void 0:e.status)?(n(e.data),y(1)):o({error:null==e?void 0:e.error,action:null==e?void 0:e.action})}));var t=pe(W.routeConfig.phoneRoute,e);h(t).catch(o)}))}},{key:"gotoSecondaryMobilePage",value:function(e){return new Promise((function(n,o){l.modules.event.once(v.secondMobileVerify,(function(e){(null==e?void 0:e.status)?(n(e.data),y(1)):o({error:null==e?void 0:e.error,action:null==e?void 0:e.action})}));var t=pe(W.routeConfig.secondaryVerifyRoute,e);h(t).catch(o)}))}},{key:"launchCompYoda",value:function(e,n){return new Promise((function(o,t){var r=n.selectComponent("#yoda");r?(n.yodaEvent=function(e){1===e.detail.status?o(e.detail):e&&e.detail&&"10204"===e.detail.code?t(new fe("用户主动关闭验证")):t(new ge("yoda验证失败: ".concat(JSON.stringify(e.detail))))},ve().then((function(n){r.init({requestCode:e,env:l.config.env,appletsfp:n})}))):t(new ge("请在页面wxml中添加yodaComp组件"))}))}},{key:"launchPageYoda",value:function(e){return new Promise((function(n,o){var t=(getApp()||{}).globalData;t||o(new ge("getApp()调用失败")),t.accountYodaCallBack=function(e){e&&1===e.status&&e.requestCode&&e.responseCode?n(e):e&&0===e.status&&"10204"===e.code?o(new fe("用户主动关闭验证")):o(new ge("yoda验证失败: ".concat(JSON.stringify(e)))),wx.navigateBack()},t.YodaUnload=function(){o(new fe("用户主动退出yoda页面"))},ve().then((function(n){var t="".concat(W.routeConfig.yodaPageRoute,"?requestCode=").concat(e,"&env=").concat(l.config.env,"&appletsfp=").concat(n,"&callbackName=").concat("accountYodaCallBack");h(t).catch(o)}))}))}}]),e}();se([he(me.activate),ye(me.activate)],we.prototype,"activate",null),se([he(me.gotoPhoneConfirmPage),ye(me.gotoPhoneConfirmPage)],we.prototype,"gotoPhoneConfirmPage",null),se([he(me.gotoSecondaryMobilePage),ye(me.gotoSecondaryMobilePage)],we.prototype,"gotoSecondaryMobilePage",null),se([he(me.launchCompYoda),ye(me.launchCompYoda)],we.prototype,"launchCompYoda",null),se([he(me.launchPageYoda),ye(me.launchPageYoda)],we.prototype,"launchPageYoda",null);var be=l.utils,Ce=be.MtAPIError,Se=be.request,xe=be.getFingerPrint,Me={"content-type":"application/x-www-form-urlencoded"};var ke=l.utils,_e=ke.request,Pe=ke.MtAPIError,Le="http://verify.inf.test.meituan.com",Re="https://verify.meituan.com",Ve=function(){return"".concat("test"===l.config.env?Le:Re,"/v2/ext_api/page_data")},Te=function(e){return"".concat("test"===l.config.env?Le:Re,"/v2/ext_api/").concat(e,"/info")},Fe=function(e){return"".concat("test"===l.config.env?Le:Re,"/v2/ext_api/").concat(e,"/verify")},Be=Object.freeze({__proto__:null,get ActivateScenceType(){return R},get ErrorCodeEnum(){return L},getExtInfo:function(e,n){var o=a({},n);return 4===o.id&&(o.moduleEnable=!0),_e({url:Te(e),header:M,data:o})},getInfoUrl:Te,getPageData:function(e){var n=Ve();return _e({url:n,header:M,data:{requestCode:e}}).then((function(e){var o=e.status,t=e.error,r=e.data;if(0===o||!r)throw new Pe(n,t||{code:-2,message:"response data: ".concat(JSON.stringify(e))});return r}))},getPageDataUrl:Ve,getVerifyInfo:function(e,n){var o=a({},n),t=Fe(e);return _e({url:t,header:M,data:o}).then((function(e){var n=e.status,o=e.error,r=e.data;if(0===n||!r)throw new Pe(t,o||{code:-2,message:"response data: ".concat(JSON.stringify(e))});return r}))},getVerifyUrl:Fe,requestLogout:D,requestMobileBindApply:function(e){var n=l.config.ucUrls.wxbindapply;return Promise.all([O(),E()]).then((function(o){var t=r(o,2),i=t[0],c=t[1];return B({url:n,header:M,data:a(a({},e),{},{wechatFingerprint:i,code:c})})})).then((function(e){var o=e.data,t=e.error;if(t)throw new F(n,t);var r=(o||{}).requestCode;if(!r)throw new F(n,{code:-2,message:"response data: ".concat(JSON.stringify(e))});return r}))},requestMobileBindLogin:function(e){var n=l.config.ucUrls.wxbind;return Promise.all([O(),E()]).then((function(o){var t=r(o,2),i=t[0],c=t[1];return B({url:n,header:M,data:a(a({},e),{},{wechatFingerprint:i,code:c})})}))},requestNewSmsCode:function(e){var n=l.config.ucUrls.sendnewcode;return Se({url:n,header:Me,data:a({countryCode:"86"},e)}).then((function(e){var o=(e||{}).error;if(o)return o;throw new Ce(n,{code:-2,message:"response data: ".concat(JSON.stringify(e))})}))},requestSecondVerifyLogin:A,requestSmartCheck:function(e){var n=l.config.ucUrls.smartcheck;return xe().then((function(o){return Se({url:n,header:Me,data:a({uuid:l.config.uuid,appId:l.config.appId,wechatFingerprint:o},e)})})).then((function(e){var o=(e||{}).error;if(o&&0===o.code&&o.data)return o.data;throw new Ce(n,o||{code:-2,message:"response data: ".concat(JSON.stringify(e))})}))},requestTicketLogin:function(e){var n=l.config.ucUrls.ticketlogin;return B({url:n,header:M,data:a({},e)}).then((function(e){var o=e.error,t=e.user;if(o){var r=(o||{}).code;if(101203===r||101202===r||101284===r)return{error:o};throw new F(n,o)}var i=t||{},c=i.token,u=i.id,l=i.openId,s=i.openIdCipher,d=i.unionId,g=i.uniqueIdCipher;if(!c||!u)throw new F(n,{code:-2,message:"response data: ".concat(JSON.stringify(e))});var f=l&&s&&d&&a({openId:l,openIdCipher:s,unionId:d},g?{unionIdCipher:g}:{});return a({token:c,userId:u,isSignup:!0},f)}))},requestVerifyNewPhone:function(e){var n=l.config.ucUrls.verifynew;return Se({url:n,header:Me,data:a({countryCode:"86"},e)}).then((function(e){var o=e||{},t=o.data,r=o.error;if(t)return t;throw new Ce(n,r||{code:-2,message:"response data: ".concat(JSON.stringify(e))})}))},requestWxMobileLogin:I}),Oe=new(l.applyMixins(ue,[we]));exports.controller=Be,exports.default=Oe,exports.extConfig=W,exports.extUtils=le;
},{isPage:false,isComponent:false,currentFile:'account/account-ext/login/index.js'});$gwx0_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_0 || [];
function gz$gwx0_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'?:'],[[7],[3,'popup']],[1,true],[1,false]])
Z([[2,'?:'],[[7],[3,'popup']],[1,'login-card'],[1,'form-container']])
Z([[6],[[7],[3,'protocolConfig']],[3,'protocolList']])
Z([3,'id'])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'protocolConfig']],[3,'protocolList']],[3,'length']],[1,1]]])
Z([[2,'!'],[[7],[3,'popup']]])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_0=true;
var x=['./account/account-ext/components/card/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_0_1()
var oB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_v()
_(oH,oJ)
if(_oz(z,4,hG,cF,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
return oH
}
oD.wxXCkey=2
_2z(z,2,fE,e,s,gg,oD,'item','index','id')
var xC=_v()
_(oB,xC)
if(_oz(z,5,e,s,gg)){xC.wxVkey=1
}
xC.wxXCkey=1
_(r,oB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/components/card/index.wxml'] = [$gwx0_XC_0, './account/account-ext/components/card/index.wxml'];else __wxAppCode__['account/account-ext/components/card/index.wxml'] = $gwx0_XC_0( './account/account-ext/components/card/index.wxml' );
	;__wxRoute = "account/account-ext/components/card/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/components/card/index.js";define("account/account-ext/components/card/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../account-core/index.js"),i=require("../../login/index.js");require("../../../npm/vendor.js");var o=t.utils,n=o.wxLogin,a=o.CanceledError,r=o.ReportResultEnum,l=i.extUtils,s=l.EVENT_KEYS,c=l.showModal,d=l.SessionEvent,u=l.METRIC_KEYS,g=l.bids,h=l.cids,m=l.lxCommonOptions,p=i.extConfig,L=p.routeConfig,f=p.entryPageOption,C=p.protocolOption,k=p.customTips,v=e({cid:h.entry},m),x=function(){var t=f.title,i=f.wxLoginText,o=f.mobileLoginText,n=f.imageSrc,a=f.imageMode,r=f.imageStyle;return{title:t,wxLoginText:i,mobileLoginText:o,wxLoginStyle:f.wxLoginStyle,mobileLoginStyle:f.mobileLoginStyle,radioChecked:!1,radioColor:f.radioColor,denyLoginText:f.denyLoginText,denyLoginStyle:f.denyLoginStyle,image:{src:n,mode:a,style:r},protocolConfig:e(e({},C),{},{protocolList:C.protocolList.map((function(t){return e(e({},t),{},{url:encodeURIComponent(t.url)})}))}),showNote:!1,webviewRoute:L.webviewRoute}};Component({properties:{popup:{type:Boolean,value:!0},poiid:{type:String,value:""},specialRiskCode:{type:String,value:"0"}},data:e({mobileLock:!1,wxMobileLock:!1,loginCode:void 0},x()),lifetimes:{attached:function(){this.setData(e(e({},x()),this.data.popup?i.extConfig.cardOption:{}))}},pageLifetimes:{show:function(){!this.data.popup&&t.config.entryPageOption&&t.config.entryPageOption.denyLoginStyle&&t.modules.lx&&t.modules.lx.moduleView(g.denyLoginMV,{},v)}},methods:{onClickRadio:function(){var e=!this.data.radioChecked;this.setData({radioChecked:e}),e&&this.setData({showNote:!1})},lockClick:function(e,t){var i,o=this;1===e?(this.data.wxMobileLock=!0,i=setTimeout((function(){o.data.wxMobileLock=!1,clearTimeout(i),i=null}),t||2e3)):(this.data.mobileLock=!0,i=setTimeout((function(){o.data.mobileLock=!1,clearTimeout(i),i=null}),t||2e3))},getLoginCode:function(){var e=this;this.data.radioChecked?this.data.wxMobileLock||(this.triggerEvent(d.click),this.lockClick(2),n().then((function(t){e.data.loginCode=t})).catch((function(){return null}))):this.setData({showNote:!0})},wxMobileLoginClick:function(e){var o=this;if(!this.data.wxMobileLock){this.lockClick(2);var n=e.detail;if(1400001!==n.errno){if(null==n.iv)return this.triggerEvent(d.refusePhone),void c({content:k.refusePhone});this.triggerEvent(d.allowPhone),i.default.wxMobileLogin(n,this.data.loginCode).then((function(e){o.triggerEvent(s.cardLogin,{status:1,data:e})})).catch((function(e){e.action&&(e=e.error),e instanceof a||c({title:"错误",content:e.msg})}))}else{var l=Date.now();i.default.mobileBindLoginFromEntry().then((function(e){t.modules.monitor.metricReport(u.unpaidWxMobileLogin,Date.now()-l,{success:r.success,apiName:"mobileLoginFromEntry"}),o.triggerEvent(s.cardLogin,{status:1,data:e})})).catch((function(){t.modules.monitor.metricReport(u.unpaidWxMobileLogin,Date.now()-l,{success:r.success,apiName:"mobileLoginFromEntry"})}))}}},mobileLoginClick:function(){var e=this;if(this.data.radioChecked){if(!this.data.mobileLock){this.lockClick(1),this.lockClick(2),this.triggerEvent(d.gotoSMSPageClick);var t={specialRiskCode:this.data.specialRiskCode,poiid:this.data.poiid};i.default.mobileBindLoginFromEntry(t).then((function(t){e.triggerEvent(s.cardLogin,{status:1,data:t})})).catch((function(){return null}))}}else this.setData({showNote:!0})},closeCard:function(){this.triggerEvent(d.closeCard),this.triggerEvent(s.cardLogin,{status:0,error:new a("用户关闭登录卡片")})},denyLogin:function(){t.modules.lx&&t.modules.lx.moduleClick(g.denyLoginMC,{},v),this.triggerEvent(s.cardLogin,{status:0,error:new a("用户主动拒绝登录")})}}});
},{isPage:false,isComponent:true,currentFile:'account/account-ext/components/card/index.js'});require("account/account-ext/components/card/index.js");$gwx0_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_1 || [];
function gz$gwx0_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_1=true;
var x=['./account/account-ext/components/logout-button/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_1_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/components/logout-button/index.wxml'] = [$gwx0_XC_1, './account/account-ext/components/logout-button/index.wxml'];else __wxAppCode__['account/account-ext/components/logout-button/index.wxml'] = $gwx0_XC_1( './account/account-ext/components/logout-button/index.wxml' );
	;__wxRoute = "account/account-ext/components/logout-button/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/components/logout-button/index.js";define("account/account-ext/components/logout-button/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../account-core/index.js"),t=require("../../login/index.js");require("../../../npm/vendor.js");var n=e.utils.CallError,o=t.extUtils.EVENT_KEYS;Component({properties:{text:{type:String,value:"退出登录"},businessChannel:{type:String,value:""}},externalClasses:["custom-class"],methods:{onTap:function(){var r=this,s=getCurrentPages()||[],u=s[0]&&s[0].route||"";t.default.logout({page:u,logout_type:"10000",reason:"用户主动",business_channel:this.data.businessChannel||"".concat(e.config.risk_partner),app_channel:e.config.appName}).then((function(t){t?(r.triggerEvent(o.logout,{status:1}),e.modules.sharedEvent.emit("accountLogout",{from:e.config.uniqueId,status:1})):(r.triggerEvent(o.logout,{status:0,error:new n("拒绝退出登录")}),e.modules.sharedEvent.emit("accountLogout",{from:e.config.uniqueId,status:0,error:new n("拒绝退出登录")}))})).catch((function(t){r.triggerEvent(o.logout,{status:0,error:t}),e.modules.sharedEvent.emit("accountLogout",{from:e.config.uniqueId,status:0,error:t})}))}}});
},{isPage:false,isComponent:true,currentFile:'account/account-ext/components/logout-button/index.js'});require("account/account-ext/components/logout-button/index.js");$gwx0_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_2 || [];
function gz$gwx0_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_2=true;
var x=['./account/account-ext/pages/activate-ok/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_2_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/activate-ok/index.wxml'] = [$gwx0_XC_2, './account/account-ext/pages/activate-ok/index.wxml'];else __wxAppCode__['account/account-ext/pages/activate-ok/index.wxml'] = $gwx0_XC_2( './account/account-ext/pages/activate-ok/index.wxml' );
	;__wxRoute = "account/account-ext/pages/activate-ok/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/activate-ok/index.js";define("account/account-ext/pages/activate-ok/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../account-core/index.js"),t=require("../../login/index.js");require("../../../npm/vendor.js");var a=t.extUtils.EVENT_KEYS;Page({onReady:function(){wx.navigateBack({delta:2,success:function(){e.modules.event.emit(a.activate,{status:1,data:"ok"})}})}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/activate-ok/index.js'});require("account/account-ext/pages/activate-ok/index.js");$gwx0_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_3 || [];
function gz$gwx0_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_3=true;
var x=['./account/account-ext/pages/activate/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_3_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/activate/index.wxml'] = [$gwx0_XC_3, './account/account-ext/pages/activate/index.wxml'];else __wxAppCode__['account/account-ext/pages/activate/index.wxml'] = $gwx0_XC_3( './account/account-ext/pages/activate/index.wxml' );
	;__wxRoute = "account/account-ext/pages/activate/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/activate/index.js";define("account/account-ext/pages/activate/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),n=require("../../../account-core/index.js"),t=require("../../login/index.js");require("../../../npm/vendor.js");var r=n.utils,o=r.getSysInfo,a=r.SDKError,i=r.formatUrl,s=t.extUtils.EVENT_KEYS,u={prod:"https://passport.meituan.com/useraccount/new/unlock",test:"http://passport.fe.test.sankuai.com/useraccount/new/unlock"};(n.modules.monitor.getOwlPage()||Page)({manualBack:!0,env:n.ENV.prod,data:{url:""},onLoad:function(r){var c,p,m,l,d,f,v,k,g,h,_=this;this.env=n.config.env||n.ENV.prod,(c=r||{},p=c.mobile,m=n.config,l=m.version_name,d=m.risk_app,f=m.risk_partner,v=m.risk_platform,k=n.config.platform||o().platform,g=n.config.appId,h=k.toLowerCase(),n.core.getWxIds().then((function(n){if(!n)throw new a("获取wxIds失败");var r=n.openId,o=n.unionId;return e(e({openid:r,unionid:o,loginSdkVersion:"6.8.1",toMiniUrl:t.extConfig.routeConfig.activateOkRoute,countrycode:86},p&&{content:"{params:{username:'".concat(p,"'}}")}),{},{appid:g,utm_medium:h,isApp:!1,version_name:l,risk_app:d,risk_partner:f,risk_platform:v})}))).then((function(e){var n=i(u[_.env],e);_.setData({url:n})})).catch((function(e){_.manualBack=!1,wx.navigateBack({success:function(){n.modules.event.emit(s.activate,{status:0,error:e})}})}))},onUnload:function(){this.manualBack&&n.modules.event.emit(s.activate,{status:0,error:new n.CanceledError("用户主动退出激活页面")})}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/activate/index.js'});require("account/account-ext/pages/activate/index.js");$gwx0_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_4 || [];
function gz$gwx0_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'form-container'])
Z([3,'display: inline-flex; align-items: center;height: 44rpx'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'phoneNumber']],[[6],[[7],[3,'phoneNumber']],[3,'length']]],[[2,'>'],[[6],[[7],[3,'phoneNumber']],[3,'length']],[1,0]]])
Z([[6],[[7],[3,'countdown']],[3,'hidden']])
Z([[2,'!'],[[6],[[7],[3,'countdown']],[3,'hidden']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'mobileCode']],[[6],[[7],[3,'mobileCode']],[3,'length']]],[[2,'>'],[[6],[[7],[3,'mobileCode']],[3,'length']],[1,0]]])
Z([[7],[3,'showProtocal']])
Z([[6],[[7],[3,'protocolConfig']],[3,'protocolList']])
Z([3,'id'])
Z([[2,'<'],[[7],[3,'index']],[[2,'-'],[[6],[[6],[[7],[3,'protocolConfig']],[3,'protocolList']],[3,'length']],[1,1]]])
Z([3,'yodaEvent'])
Z([3,'yoda-component'])
Z([3,'yoda'])
Z([3,'yodaRef'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_4=true;
var x=['./account/account-ext/pages/bind/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_4_1()
var bO=_n('view')
_rz(z,bO,'class',0,e,s,gg)
var oR=_n('view')
_rz(z,oR,'style',1,e,s,gg)
var fS=_v()
_(oR,fS)
if(_oz(z,2,e,s,gg)){fS.wxVkey=1
}
var cT=_v()
_(oR,cT)
if(_oz(z,3,e,s,gg)){cT.wxVkey=1
}
var hU=_v()
_(oR,hU)
if(_oz(z,4,e,s,gg)){hU.wxVkey=1
}
fS.wxXCkey=1
cT.wxXCkey=1
hU.wxXCkey=1
_(bO,oR)
var oP=_v()
_(bO,oP)
if(_oz(z,5,e,s,gg)){oP.wxVkey=1
}
var xQ=_v()
_(bO,xQ)
if(_oz(z,6,e,s,gg)){xQ.wxVkey=1
var oV=_v()
_(xQ,oV)
var cW=function(lY,oX,aZ,gg){
var e2=_v()
_(aZ,e2)
if(_oz(z,9,lY,oX,gg)){e2.wxVkey=1
}
e2.wxXCkey=1
return aZ
}
oV.wxXCkey=2
_2z(z,7,cW,e,s,gg,oV,'item','index','id')
}
oP.wxXCkey=1
xQ.wxXCkey=1
_(r,bO)
var b3=_mz(z,'yodaComp',['bind:yodaevent',10,'class',1,'id',2,'ref',3],[],e,s,gg)
_(r,b3)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/bind/index.wxml'] = [$gwx0_XC_4, './account/account-ext/pages/bind/index.wxml'];else __wxAppCode__['account/account-ext/pages/bind/index.wxml'] = $gwx0_XC_4( './account/account-ext/pages/bind/index.wxml' );
	;__wxRoute = "account/account-ext/pages/bind/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/bind/index.js";define("account/account-ext/pages/bind/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),o=require("../../../../@babel/runtime/helpers/objectSpread2"),n=["action"],i=["action"],a=require("../../../account-core/index.js"),s=require("../../login/index.js");require("../../../npm/vendor.js");var r=s.controller,l=r.requestMobileBindLogin,c=r.requestSecondVerifyLogin,d=r.ErrorCodeEnum,u=r.ActivateScenceType,h=a.utils.MtAPIError,f=s.extUtils,g=f.LoginTypeEnum,m=f.ResultTypeEnum,p=f.ProcessTypeEnum,C=f.RiskSceneTypeEnum,v=f.isSignupToProcessType,x=f.bids,y=f.lxCommonOptions,b=f.cids,S=f.LoginProcessTypeMap,w=(f.PhoneConfirmActionEnum,f.SecondaryVerifyEnum,s.extConfig.customTips),k=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:wx.showToast;return/^1[0-9]\d{9}$/.test(e)?e:(t({title:w.illegalPhoneNumber,mask:!0,icon:"none",duration:1200}),!1)},M=a.utils,P=M.MtAPIError,T=M.CanceledError,I=M.asyncFunctionWrapper,V=s.extUtils,L=V.throttle,D=V.showModal,E=V.EVENT_KEYS,q=V.navigateBack,_=V.cids,B=V.bids,R=V.lxCommonOptions,N=s.extConfig,A=N.SMSPageOption,O=N.customTips,j=N.protocolOption,H=s.controller,U=H.getExtInfo,W=H.getVerifyInfo,Y=H.getInfoUrl,$=H.getPageData,F=H.requestMobileBindApply,K=o({cid:_.SMS},R),z={prevPhoneLen:0,openId:"",data:{configData:A,errMsg:"",mobileCode:"",phoneNumber:"",radioChecked:!1,countdown:{limit:60,hidden:!0},showProtocal:!0,sendCodeBtn:{active:!1},submitBtn:{active:!1},protocolConfig:j},onReady:function(){var e=this.data.configData;wx.setNavigationBarTitle({title:e&&e.title||"手机登录"}),wx.setNavigationBarColor({frontColor:this.data.configData.titleBarTextColor,backgroundColor:this.data.configData.titleBarBkgColor})},onClickRadio:function(){var e=!this.data.radioChecked;this.setData({radioChecked:e}),e&&this.setData({showNote:!1})},onLoad:function(e){console.log("options",e),this.poiid=e.poiid,this.fromEntry=e.fromEntry,e.fromEntry&&this.setData({showProtocal:!1}),this.specialRiskCode=e.specialRiskCode||"0",this.openId=e.openId||""},onShow:function(){a.modules.lx&&(a.modules.lx.clearTag(this),a.modules.lx.pageView(_.SMS,{},o({},R)));var e=s.default.session&&s.default.session.SMSPageOnShow;e&&e()},onHide:function(){a.modules.lx&&a.modules.lx.pageDisappear()},onUnload:function(){a.modules.lx&&a.modules.lx.pageDisappear(),a.modules.event.emit(E.SMSLogin,{status:0,error:new T("用户从手机号登录页面退出")})},phoneInputHandler:L((function(e){var t=e&&e.detail;if(t){this.setData({errMsg:""});var o=t.value,n=t.cursor,i=t.keyCode,a=o.replace(/\s/g,""),s=n-a.length+this.prevPhoneLen;this.prevPhoneLen=a.length;var r=n;if(8===i)switch(r=n-1,n){case 3:a=a.slice(0,r)+a.slice(n);break;case 8:a=a.slice(0,r-1)+a.slice(n-1);break;case 4:case 9:break;default:r++}else s<=3?(n>=4&&r++,n>=7&&r++):s<=8&&n>8&&r++;var l=this.addSpace(a);return this.setData({phoneNumber:l,cursor:r,sendCodeBtn:{active:11===a.length},submitBtn:{active:11===a.length&&6===this.data.mobileCode.length}}),{value:l,cursor:r}}})),addSpace:function(e){var t=e.length,o=e;return t>=3&&(o="".concat(o.slice(0,3)," ").concat(o.slice(3))),t>=7&&(o="".concat(o.slice(0,8)," ").concat(o.slice(8))),o},mobileCodeInputHandler:function(e){var t=e&&e.detail;if(t){this.setData({errMsg:""});var o=t.value;this.setData({mobileCode:o,submitBtn:{active:11===this.data.phoneNumber.replace(/\s/g,"").length&&6===o.length},showVoiceTip:!1})}},resetPhone:function(){this.setData({phoneNumber:"",sendCodeBtn:{active:!1},submitBtn:{active:!1}})},resetCode:function(){this.setData({mobileCode:"",submitBtn:{active:!1}})},sendVerifyCodeClick:L((function(){var e=this;if(this.setData({errMsg:""}),this.data.sendCodeBtn.active){a.modules.lx&&a.modules.lx.moduleClick(B.getSMSCodeMC,{},K);var t=s.default.session&&s.default.session.SMSClick;t&&t();var o=k(this.data.phoneNumber.replace(/\s/g,""),(function(t){return e.setData({errMsg:t.title})}));if(o)return I((function(){return e.sendVerifyCodeHandler(o)}),"sendVerifyCode")().catch((function(e){e instanceof T||D({title:"错误",content:e.msg})}))}else this.setData({errMsg:"请先输入完整的11位手机号"})})),yodaVerifyAndSendCode:function(e,t){var o=this;return $(t).then((function(n){var i=n.action;return o.action=i,o.extInfoParam={id:4,request_code:t,fingerprint:"",mobile:"".concat(e)},o.requestExtInfo(i,o.extInfoParam)}))},requestExtInfo:function(e,t){var o=this;return U(e,t).then((function(t){if(1!==t.status){var n=t.error;switch(n.code){case 121048:case 121060:return s.default.launchCompYoda(n.request_code,o).then((function(){return o.requestExtInfo(e,o.extInfoParam)}));default:throw new P(Y(e),n)}}else o.startCountdown()}))},loginClick:L((function(){var r=this;if(this.data.radioChecked||!this.data.showProtocal){if(this.data.submitBtn.active){a.modules.lx&&(a.modules.lx.setTagWithCtx(this,R.category,e({},_.SMS,{bid:B.loginClickMC})),a.modules.lx.moduleClick(B.loginClickMC,{},K));var f=s.default.session&&s.default.session.loginClick;f&&f();var M=this.data.phoneNumber.replace(/\s/g,"");if(k(M)){var P=function(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:wx.showToast;return/^.{6}$/.test(e)?e:(t({title:w.illegalSMSCode,mask:!0,icon:"none",duration:1200}),!1)}(this.data.mobileCode,(function(e){return r.setData({errMsg:e.title})}));if(P){if(this.extInfoParam&&this.action)return I((function(){return W(r.action,o(o({},r.extInfoParam),{},{smscode:P})).then((function(e){var f=e.response_code,k={requestCode:r.extInfoParam.request_code,responseCode:f,mobile:M,specialRiskCode:r.specialRiskCode,poiid:r.poiid};return function(e){var r,f=e.mobile,k=o({cid:b.entry},y),M=l(o({},e)).then((function p(v){var y=v.data,b=v.error;if(y)return y;switch(b.code){case d.SuspectSecondaryMobile:var S=b.data,M=S.username,P=S.avatar,T=S.userTicket,I=S.maskMobile;return s.default.gotoPhoneConfirmPage(o(o({},e),{},{username:M,mobile:f,maskMobile:I,avatar:P,userTicket:T})).then((function(e){r=e.action;e.action;return t(e,n)}));case d.SecondVerify:var V=b.data,L=V.userTicket,D=V.requestCode;wx.hideLoading();var E={login_type:g.SMSLogin,scene_type:C.second},q=s.default.launchPageYoda(D);return q.catch((function(){a.modules.lx&&a.modules.lx.moduleView(x.riskVerifyResultMV,o(o({},E),{},{result_type:m.fail}),k)})),q.then((function(e){wx.showLoading({title:w.logining}),a.modules.lx&&a.modules.lx.moduleView(x.riskVerifyResultMV,o(o({},E),{},{result_type:m.success}),k);var t=e.requestCode,n=e.responseCode;return c({requestCode:t,responseCode:n,userTicket:L})}));case d.Locked:return wx.hideLoading(),s.default.activate({login_type:s.default.loginType,scene_type:u.Login}).then((function(){return wx.showLoading({title:w.logining}),l(o({},e))})).then(p);case d.VerifySecondaryMobile:var _=b.data,B=_.userTicket,R=_.secondaryRegisterMessage;return s.default.gotoSecondaryMobilePage({secondaryRegisterMessage:R,userTicket:B}).then((function(e){r=e.action;e.action;return t(e,i)}));default:throw new h(a.config.ucUrls.wxbind,b)}}));return M.then((function(e){wx.hideLoading();var t=e.isSignup;a.modules.lx&&a.modules.lx.moduleView(x.loginResultMV,{login_type:g.SMSLogin,process_type:v(t),result_type:m.success,scene_type:r?S[r]:S.default},k)})).catch((function(e){wx.hideLoading(),e.action&&(r=e.action),a.modules.lx&&a.modules.lx.moduleView(x.loginResultMV,{login_type:g.SMSLogin,process_type:p.other,result_type:m.success,scene_type:r?S[r]:S.default},k)})),M}(o(o({},k),{},{openId:r.openId}))})).then((function(e){a.modules.event.emit(E.SMSLogin,{status:1,data:e}),q(1)}))}),"mobileLoginClick")().catch((function(e){e.action&&(e=e.error),e instanceof T||D({title:"错误",content:e.msg})}));wx.showToast({title:O.loginParamLoss,icon:"none",mask:!0,duration:1200})}}}}else this.setData({showNote:!0})})),startCountdown:function(){var e,t=this,o=this.data.countdown;o.hidden=!1,o.limit=60;var n=function(){o.limit--,o.limit<0&&(o.limit=60,o.hidden=!0,clearInterval(e)),t.setData({countdown:o})};e=setInterval(n,1e3),n(),wx.showToast({title:O.SMSCodeSent})},sendVerifyCodeHandler:function(e){var t=this;return F({mobile:e,openId:this.openId,specialRiskCode:this.specialRiskCode,poiid:this.poiid}).then((function(o){return t.yodaVerifyAndSendCode(e,o)}))}};(a.modules.monitor.getOwlPage()||Page)(z);
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/bind/index.js'});require("account/account-ext/pages/bind/index.js");$gwx0_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_5 || [];
function gz$gwx0_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'page-wrapper'])
Z([[2,'==='],[[7],[3,'pageState']],[1,'changePhone']])
Z([[2,'==='],[[7],[3,'pageState']],[1,'bindNewPhone']])
Z([[2,'==='],[[7],[3,'pageState']],[1,'checkSucc']])
Z([3,'yodaEvent'])
Z([3,'yoda-component'])
Z([3,'yoda'])
Z([3,'yodaRef'])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_5=true;
var x=['./account/account-ext/pages/change-bind-phone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_5_1()
var x5=_n('view')
_rz(z,x5,'class',0,e,s,gg)
var o6=_v()
_(x5,o6)
if(_oz(z,1,e,s,gg)){o6.wxVkey=1
}
else if(_oz(z,2,e,s,gg)){o6.wxVkey=2
}
else{o6.wxVkey=3
var f7=_v()
_(o6,f7)
if(_oz(z,3,e,s,gg)){f7.wxVkey=1
}
f7.wxXCkey=1
}
o6.wxXCkey=1
_(r,x5)
var c8=_mz(z,'yodaComp',['bind:yodaevent',4,'class',1,'id',2,'ref',3],[],e,s,gg)
_(r,c8)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/change-bind-phone/index.wxml'] = [$gwx0_XC_5, './account/account-ext/pages/change-bind-phone/index.wxml'];else __wxAppCode__['account/account-ext/pages/change-bind-phone/index.wxml'] = $gwx0_XC_5( './account/account-ext/pages/change-bind-phone/index.wxml' );
	;__wxRoute = "account/account-ext/pages/change-bind-phone/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/change-bind-phone/index.js";define("account/account-ext/pages/change-bind-phone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/slicedToArray"),n=require("../../../account-core/index.js"),o=require("../../login/index.js");require("../../../npm/vendor.js");var i=n.modules.monitor.getOwlPage()||Page,a=n.utils,r=a.CallError,c=a.MtAPIError,s=a.CanceledError,u=a.saveLoginData,h=a.asyncFunctionWrapper,d=o.extUtils,f=d.EVENT_KEYS,l=d.showModal,m=d.throttle,C=o.extConfig,g=C.changeBindPageOption,p=C.customTips,k=o.controller,w=k.requestSmartCheck,v=k.requestNewSmsCode,P=k.requestVerifyNewPhone,I=k.getExtInfo,b=k.getVerifyInfo,x=k.getInfoUrl;i({token:"",ticket:"",willUnload:!1,newPhoneNumber:"",smartCheckRequestCode:"",smartCheckResponseCode:"",extInfoParam:{id:4,fingerprint:"",request_code:"",mobile:""},setBindMobileAction:"setbindmobile",data:{title:"更换手机号",pageState:"checking",checkImage:{succSrc:"https://p1.meituan.net/codeman/4425def0f660e5ea550909ad6f9c6f269881.png",shieldSrc:"https://p1.meituan.net/codeman/bb9ff1fc8ab8da0f4241399e4f29376c4681.png",rotateSrc:"https://p1.meituan.net/codeman/d10f442abb65b5f816ffc98acdd914bd6992.png"},checkText:"正在进行智能安全检测...",canGetNewCode:!1,countdown:{limit:60,hidden:!0},focus:!0,configData:g},onLoad:function(){var e=this,i=n.core.getWxIdsSync()||{},a=i.openIdCipher,c=i.unionIdCipher,s=n.core.getAuthInfo().then((function(t){var o=(t||{}).token;if(!o)throw new r("换绑手机号前未登录");return e.token=o,(a&&c?Promise.resolve({openIdCipher:a,unionIdCipher:c}):n.fetchWxIds()).then((function(e){var t=e.openIdCipher,n=e.unionIdCipher;return w({token:o,openIdCipher:t,unionIdCipher:n})}))}));Promise.all([this.changeCheckText("正在检测您的账户环境...").then((function(){return e.changeCheckText("正在检测当前账号状态...")})),s]).then((function(n){var i=t(n,2),a=(i[0],i[1]);if(!e.willUnload){var r=a.requestCode,c=a.ticket;if(e.ticket=c,r)return e.smartCheckRequestCode=r,o.default.launchPageYoda(r).then((function(t){var n=t.responseCode;e.smartCheckResponseCode=n,e.setData({checkText:"您的账户当前处于安全环境，可直接输入要更换的新手机号",pageState:"checkSucc"})}));e.setData({checkText:"您的账户当前处于安全环境，可直接输入要更换的新手机号",pageState:"checkSucc"})}})).catch((function(e){n.modules.event.emit(f.changeBindPhone,{status:0,error:e}),wx.navigateBack()}))},onReady:function(){wx.setNavigationBarTitle({title:this.data.title})},onShow:function(){var e=o.default.session&&o.default.session.changeBindPageOnShow;e&&e()},onUnload:function(){n.modules.event.emit(f.changeBindPhone,{status:0,error:new s("用户从换绑手机号页面退出")})},changeCheckText:function(e){var t=this;return new Promise((function(n){setTimeout((function(){t.setData({checkText:e}),n(e)}),900)}))},onChangePhoneClick:function(){var e=o.default.session&&o.default.session.changePhoneButtonClick;e&&e(),this.setData({pageState:"changePhone"})},phoneInputHandler:function(e){var t=e&&e.detail;if(t){var n=t.value;this.newPhoneNumber=n,this.setData({canGetNewCode:/^1[0-9]\d{9}$/.test(this.newPhoneNumber)})}},onGetNewCodeClick:m((function(){if(this.data.canGetNewCode){var e=o.default.session&&o.default.session.changePhoneGetNewCode;return e&&e(),h(this.getNewSmsCode,"getNewSmsCode").call(this).catch((function(e){e instanceof s||l({title:"错误",content:e.msg})}))}})),getNewSmsCode:function(){var e=this;return v({mobile:this.newPhoneNumber,token:this.token,requestCode:this.smartCheckRequestCode,responseCode:this.smartCheckResponseCode,ticket:this.ticket,confirm:0}).then((function(t){return t&&101055===t.code?l({showCancel:!0,content:t.message}).then((function(t){if(t)return v({mobile:e.newPhoneNumber,token:e.token,requestCode:e.smartCheckRequestCode,responseCode:e.smartCheckResponseCode,ticket:e.ticket,confirm:1})})):t})).then((function(t){if(t&&t.data){var o=t.data.requestCode;return e.extInfoParam={id:4,request_code:o,fingerprint:"",mobile:"".concat(e.newPhoneNumber)},e.requestExtInfo(e.setBindMobileAction,e.extInfoParam)}throw new c(n.config.ucUrls.sendnewcode,t)}))},requestExtInfo:function(e,t){var n=this;return I(e,t).then((function(t){if(1===t.status)n.setData({pageState:"bindNewPhone"}),n.startCountdown();else{var i=t.error;switch(i.code){case 121048:case 121060:return o.default.launchCompYoda(i.request_code,n).then((function(){return n.requestExtInfo(e,n.extInfoParam)}));default:throw new c(x(e),i)}}}))},startCountdown:function(){var e,t=this,n=this.data.countdown;n.hidden=!1;var o=function(){n.limit--,n.limit<0&&(n.limit=60,n.hidden=!0,clearInterval(e)),t.setData({countdown:n})};e=setInterval(o,1e3),o(),wx.showToast({title:p.SMSCodeSent})},codeInputHandler:m((function(e){var t=e&&e.detail;if(t){var n=t.value;if(n&&6===n.length)return h(this.verifyNewPhone,"verifyNewPhone").call(this,n).catch((function(e){e instanceof s||l({title:"错误",content:e.msg})}))}})),verifyNewPhone:function(t){var n=this;return b(this.setBindMobileAction,e(e({},this.extInfoParam),{},{smscode:t})).then((function(e){var t=e.response_code;return P({mobile:n.newPhoneNumber,token:n.token,requestCode:n.extInfoParam.request_code,responseCode:t,ticket:n.ticket})})).then((function(e){n.changeComplete(e)}))},changeComplete:function(t){0===t.success?n.core.getAuthInfo().then((function(o){if(null==o?void 0:o.token){var i=e(e({},o),{},{token:t.token});n.modules.event.emit(f.changeBindPhone,{status:1,data:i}),u(i),wx.navigateBack()}})):l({content:p.changeBindFail})},sendVerifyCodeClick:m((function(){return h(this.requestExtInfo,"requestExtInfo").call(this,this.setBindMobileAction,this.extInfoParam)}))});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/change-bind-phone/index.js'});require("account/account-ext/pages/change-bind-phone/index.js");$gwx0_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_6 || [];
function gz$gwx0_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_6=true;
var x=['./account/account-ext/pages/confirm-phone/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_6_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/confirm-phone/index.wxml'] = [$gwx0_XC_6, './account/account-ext/pages/confirm-phone/index.wxml'];else __wxAppCode__['account/account-ext/pages/confirm-phone/index.wxml'] = $gwx0_XC_6( './account/account-ext/pages/confirm-phone/index.wxml' );
	;__wxRoute = "account/account-ext/pages/confirm-phone/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/confirm-phone/index.js";define("account/account-ext/pages/confirm-phone/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/regeneratorRuntime"),n=require("../../../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../../../@babel/runtime/helpers/objectWithoutProperties"),i=require("../../../../@babel/runtime/helpers/objectSpread2"),r=["mobile","maskMobile","username","avatar","userTicket"],a=require("../../../account-core/index.js"),s=require("../../login/index.js");require("../../../npm/vendor.js");var l=s.extUtils,u=l.EVENT_KEYS,c=l.ResultTypeEnum,d=l.RiskSceneTypeEnum,m=l.LoginTypeEnum,f=l.PhoneConfirmActionEnum,p=l.showModal,g=l.cids,h=l.lxCommonOptions,y=l.bids,x=s.controller,C=x.requestTicketLogin,T=x.requestWxMobileLogin,M=x.requestMobileBindLogin,v=x.requestSecondVerifyLogin,b=x.ErrorCodeEnum,k=x.ActivateScenceType,R=encodeURIComponent("https://p0.meituan.net/travelcube/92179d61ccef0509fe9df8d71b8db183251897.png"),q=i({cid:g.confirmPhone},h);(a.modules.monitor.getOwlPage()||Page)({lxInstance:null,manualBack:!0,reqParams:{},userTicket:"",activeOK:!1,data:{maskMobile:"",username:"",avatar:""},onLoad:function(e){var t=e||{},n=t.mobile,l=t.maskMobile,c=t.username,d=t.avatar,p=t.userTicket,g=o(t,r);this.activeOK=!1,this.reqParams=g,s.default.loginType===m.SMSLogin&&(this.reqParams=i(i({},g),{},{mobile:n})),this.userTicket=p,(l||n)&&c&&p?this.setData({maskMobile:l||n,username:decodeURIComponent(c),avatar:decodeURIComponent(d||R)}):(this.manualBack=!1,wx.navigateBack({success:function(){a.modules.event.emit(u.phoneConfirm,{status:0,error:new a.SDKError("二次放号页面缺少必要参数：".concat(JSON.stringify(e))),action:f.unLoadPage})}}))},onShow:function(){a.modules.lx&&(a.modules.lx.clearTag(this),a.modules.lx.pageView(g.confirmPhone,{custom:{login_type:s.default.loginType}},i({},h))),this.activeOK&&(wx.showToast({title:s.extConfig.customTips.activeOK,icon:"none",mask:!0,duration:1200}),this.activeOK=!1)},secondLoginRequest:function(e,t){var n=this;t(i(i({},this.reqParams),{},{userTicket:this.userTicket,loginAfterSecondaryMobile:!0})).then((function(t){var o=t.data,r=t.error;if(o)n.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:e},o)});else if(r){var l=(r||{}).code;if(l===b.SecondVerify){var m=r.data,f=m.userTicket,x=m.requestCode,C={login_type:s.default.loginType,scene_type:d.second},T=s.default.launchPageYoda(x);return T.catch((function(){a.modules.lx&&a.modules.lx.moduleView(y.riskVerifyResultMV,i(i({},C),{},{result_type:c.fail}),i({cid:g.entry},h))})),T.then((function(t){a.modules.lx&&a.modules.lx.moduleView(y.riskVerifyResultMV,i(i({},C),{},{result_type:c.success}),i({cid:g.entry},h));var o=t.requestCode,r=t.responseCode;return v({requestCode:o,responseCode:r,userTicket:f}).then((function(t){n.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:e},t)})}))}))}if(l===b.Locked)return s.default.activate({login_type:s.default.loginType,scene_type:k.Secondary}).then((function(){n.activeOK=!0}));p({title:"错误",content:r.message||"登录失败，请稍后重试"})}})).catch((function(t){p({title:"错误",content:t.msg||t.message}),t instanceof a.CanceledError||a.modules.event.emit(u.phoneConfirm,{status:0,error:t,action:e})}))},tapCfrm:function(){this.lxMCReport("confirmPhone","isMineMC"),s.default.loginType===m.wxMobileLogin?this.secondLoginRequest(f.isMine,T):s.default.loginType===m.SMSLogin&&this.secondLoginRequest(f.isMine,M)},tapReg:function(){var e=this;this.lxMCReport("confirmPhone","notMineMC");var o="如果确认不是你的账号，我们将通过手机号（".concat(this.data.maskMobile,"）为你注册新的美团账号，原账号将解绑。");a.modules.lx&&a.modules.lx.moduleView(y.secondaryRegisterMV,{login_type:s.default.loginType},q),p({title:"要注册新账号吗？",content:o,showCancel:!0,confirmText:"确定注册",cancelText:"取消"}).then(function(){var o=n(t().mark((function n(o){return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:if(o){t.next=2;break}return t.abrupt("return",e.lxMCReport("confirmPhone","secondaryRegisterCancelMC"));case 2:e.lxMCReport("confirmPhone","secondaryRegisterConfirmMC"),C({userTicket:e.userTicket}).then((function(t){var n=t||{},o=n.token,r=n.userId,l=n.error;if(o&&r)e.manualBack=!1,a.modules.event.emit(u.phoneConfirm,{status:1,data:i({action:f.registerNewAccount},t)});else if(l){var c=l.data||{},d=c.propertyReason,g=c.propertyMessage;d?(a.modules.lx&&a.modules.lx.moduleView(y.secondaryAssetMV,{login_type:s.default.loginType},q),p({title:"请联系客服协助",content:d,confirmText:"我知道了"})):g?(a.modules.lx&&a.modules.lx.moduleView(y.secondaryLoginMV,{login_type:s.default.loginType},q),p({title:"请登录账号",content:g,showCancel:!0,confirmText:"去登录",cancelText:"取消"}).then((function(t){if(!t)return e.lxMCReport("confirmPhone","secondaryLoginCancelMC");e.lxMCReport("confirmPhone","secondaryLoginConfirmMC"),s.default.loginType===m.wxMobileLogin?e.secondLoginRequest(f.loginCurrentAccount,T):s.default.loginType===m.SMSLogin&&e.secondLoginRequest(f.loginCurrentAccount,M)}))):p({title:"错误",content:l.message})}})).catch((function(e){p({title:"错误",content:e.msg})}));case 4:case"end":return t.stop()}}),n)})));return function(e){return o.apply(this,arguments)}}())},lxMCReport:function(t,n){a.modules.lx&&(a.modules.lx.setTagWithCtx(this,"group",e({},g[t],{bid:y[n],login_type:s.default.loginType})),a.modules.lx.moduleClick(y[n],{login_type:s.default.loginType},q))},onUnload:function(){a.modules.lx&&a.modules.lx.pageDisappear(),this.manualBack&&a.modules.event.emit(u.phoneConfirm,{status:0,error:new a.CanceledError("用户主动退出二次放号检测页面"),action:f.unLoadPage})}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/confirm-phone/index.js'});require("account/account-ext/pages/confirm-phone/index.js");$gwx0_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_7 || [];
function gz$gwx0_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'onAllowPhone'])
Z([3,'onCardLogin'])
Z([3,'onClick'])
Z([3,'onGotoSMSPageClick'])
Z([3,'onRefusePhone'])
Z([[7],[3,'poiid']])
Z([1,false])
Z([1,true])
Z([[7],[3,'specialRiskCode']])
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_7=true;
var x=['./account/account-ext/pages/entry/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_7_1()
var cAB=_mz(z,'card',['bind:allowPhone',0,'bind:cardlogin',1,'bind:click',1,'bind:gotoSMSPageClick',2,'bind:refusePhone',3,'poiid',4,'popup',5,'showCard',6,'specialRiskCode',7],[],e,s,gg)
_(r,cAB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/entry/index.wxml'] = [$gwx0_XC_7, './account/account-ext/pages/entry/index.wxml'];else __wxAppCode__['account/account-ext/pages/entry/index.wxml'] = $gwx0_XC_7( './account/account-ext/pages/entry/index.wxml' );
	;__wxRoute = "account/account-ext/pages/entry/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/entry/index.js";define("account/account-ext/pages/entry/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),o=require("../../../account-core/index.js"),l=require("../../login/index.js");require("../../../npm/vendor.js");var i=o.utils.CanceledError,s=l.extUtils,n=s.EVENT_KEYS,t=s.lxCommonOptions,a=s.cids,u=s.bids,r=s.ResultTypeEnum,d=s.navigateBack,c=l.extConfig.entryPageOption,m=e({cid:a.entry},t);(o.modules.monitor.getOwlPage()||Page)({onLoad:function(e){this.setData({poiid:e.poiid,specialRiskCode:e.specialRiskCode})},onCardLogin:function(e){o.modules.event.emit(n.login,e.detail),d(1)},onReady:function(){var e=c.titleBarBkgColor,o=c.titleBarTextColor,l=c.title;wx.setNavigationBarColor({frontColor:o,backgroundColor:e}),wx.setNavigationBarTitle({title:l})},onShow:function(){o.modules.lx&&(o.modules.lx.clearTag(this),o.modules.lx.pageView(a.entry,{},e({},t)));var i=l.default.session&&l.default.session.entryPageOnShow;i&&i()},onHide:function(){o.modules.lx&&o.modules.lx.pageDisappear()},onUnload:function(){o.modules.lx&&o.modules.lx.pageDisappear(),o.modules.event.emit(n.login,{status:0,error:new i("用户从登录入口页面退出")})},onClick:function(){o.modules.lx&&o.modules.lx.moduleClick(u.clickMC,{},m);var e=l.default.session&&l.default.session.click;e&&e()},onGotoSMSPageClick:function(){o.modules.lx&&o.modules.lx.moduleClick(u.gotoSMSPageClickMC,{},m);var e=l.default.session&&l.default.session.gotoSMSPageClick;e&&e()},onAllowPhone:function(){o.modules.lx&&o.modules.lx.moduleView(u.authorizePhoneMV,{result_type:r.success},m);var e=l.default.session&&l.default.session.allowPhone;e&&e()},onRefusePhone:function(){o.modules.lx&&o.modules.lx.moduleView(u.authorizePhoneMV,{result_type:r.fail},m);var e=l.default.session&&l.default.session.refusePhone;e&&e()}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/entry/index.js'});require("account/account-ext/pages/entry/index.js");$gwx0_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_8 || [];
function gz$gwx0_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_8=true;
var x=['./account/account-ext/pages/secondary-mobile/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_8_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/secondary-mobile/index.wxml'] = [$gwx0_XC_8, './account/account-ext/pages/secondary-mobile/index.wxml'];else __wxAppCode__['account/account-ext/pages/secondary-mobile/index.wxml'] = $gwx0_XC_8( './account/account-ext/pages/secondary-mobile/index.wxml' );
	;__wxRoute = "account/account-ext/pages/secondary-mobile/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/secondary-mobile/index.js";define("account/account-ext/pages/secondary-mobile/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/defineProperty"),t=require("../../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../account-core/index.js"),o=require("../../login/index.js");require("../../../npm/vendor.js");var r=o.extUtils,n=r.cids,s=r.bids,a=r.lxCommonOptions,l=r.EVENT_KEYS,c=r.SecondaryVerifyEnum,u=r.showModal,d=o.controller.requestTicketLogin,m=t({cid:n.secondaryVerify},a),y=i.modules.monitor.getOwlPage()||Page,f=c.register;y({manualBack:!0,userTicket:"",data:{verifyTitle:"账号信息已确认",verifyContent:"",verifyBtnName:"注册新账号"},onLoad:function(e){var t=e||{},o=t.secondaryRegisterMessage,r=t.userTicket;this.userTicket=r,r||(this.manualBack=!1,wx.navigateBack({success:function(){i.modules.event.emit(l.secondMobileVerify,{status:0,error:new i.SDKError("二次放号引导注册页面缺少必要参数：".concat(JSON.stringify(e))),action:f})}})),this.setData({verifyContent:decodeURIComponent(o)})},onShow:function(){i.modules.lx&&(i.modules.lx.clearTag(this),i.modules.lx.pageView(n.secondaryVerify,{custom:{login_type:o.default.loginType}},t({},a)))},registerNewAccount:function(){var r=this;i.modules.lx&&(i.modules.lx.setTagWithCtx(this,"group",e({},n.secondaryVerify,{bid:s.secondaryVerifyMC,login_type:o.default.loginType})),i.modules.lx.moduleClick(s.secondaryVerifyMC,{login_type:o.default.loginType},m)),d({userTicket:this.userTicket}).then((function(e){var o=e.token,n=e.userId,s=e.error;o&&n?(r.manualBack=!1,i.modules.event.emit(l.secondMobileVerify,{status:1,data:t({action:f},e)})):s&&u({title:"错误",content:s.message})})).catch((function(e){u({title:"错误",content:e.msg||e.message}),i.modules.event.emit(l.secondMobileVerify,{status:0,error:e,action:f})}))},onUnload:function(){i.modules.lx&&i.modules.lx.pageDisappear(),this.manualBack&&i.modules.event.emit(l.secondMobileVerify,{status:0,error:new i.CanceledError("用户主动二次放号引导注册页"),action:f})}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/secondary-mobile/index.js'});require("account/account-ext/pages/secondary-mobile/index.js");$gwx0_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx0_XC_9 || [];
function gz$gwx0_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx0_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx0_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx0_XC_9=true;
var x=['./account/account-ext/pages/webview/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx0_XC_9_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx0_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx0_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['account/account-ext/pages/webview/index.wxml'] = [$gwx0_XC_9, './account/account-ext/pages/webview/index.wxml'];else __wxAppCode__['account/account-ext/pages/webview/index.wxml'] = $gwx0_XC_9( './account/account-ext/pages/webview/index.wxml' );
	;__wxRoute = "account/account-ext/pages/webview/index";__wxRouteBegin = true;__wxAppCurrentFile__="account/account-ext/pages/webview/index.js";define("account/account-ext/pages/webview/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../account-core/index.js");require("../../../npm/vendor.js"),(e.modules.monitor.getOwlPage()||Page)({data:{webViewSrc:""},onLoad:function(e){var r=e.src;this.setData({webViewSrc:decodeURIComponent(r)})}});
},{isPage:true,isComponent:true,currentFile:'account/account-ext/pages/webview/index.js'});require("account/account-ext/pages/webview/index.js");