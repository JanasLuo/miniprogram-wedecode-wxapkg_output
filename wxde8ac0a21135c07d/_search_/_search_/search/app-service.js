var __wxAppData=__wxAppData||{};var __wxAppCode__=__wxAppCode__||{};var global=global||{};var __WXML_GLOBAL__=__WXML_GLOBAL__||{entrys:{},defines:{},modules:{},ops:[],wxs_nf_init:undefined,total_ops:0};var Component=Component||function(){};var definePlugin=definePlugin||function(){};var requirePlugin=requirePlugin||function(){};var Behavior=Behavior||function(){};var __vd_version_info__=__vd_version_info__||{};var __GWX_GLOBAL__=__GWX_GLOBAL__||{};if(this&&this.__g===undefined)Object.defineProperty(this,"__g",{configurable:false,enumerable:false,writable:false,value:function(){function D(e,t){if(typeof t!="undefined")e.children.push(t)}function S(e){if(typeof e!="undefined")return{tag:"virtual",wxKey:e,children:[]};return{tag:"virtual",children:[]}}function v(e){$gwxc++;if($gwxc>=16e3){throw"Dom limit exceeded, please check if there's any mistake you've made."}return{tag:"wx-"+e,attr:{},children:[],n:[],raw:{},generics:{}}}function e(e,t){t&&e.properities.push(t)}function t(e,t,r){return typeof e[r]!="undefined"?e[r]:t[r]}function u(e){console.warn("WXMLRT_"+g+":"+e)}function r(e,t){u(t+":-1:-1:-1: Template `"+e+"` is being called recursively, will be stop.")}var s=console.warn;var n=console.log;function o(){function e(){}e.prototype={hn:function(e,t){if(typeof e=="object"){var r=0;var n=false,o=false;for(var a in e){n=n|a==="__value__";o=o|a==="__wxspec__";r++;if(r>2)break}return r==2&&n&&o&&(t||e.__wxspec__!=="m"||this.hn(e.__value__)==="h")?"h":"n"}return"n"},nh:function(e,t){return{__value__:e,__wxspec__:t?t:true}},rv:function(e){return this.hn(e,true)==="n"?e:this.rv(e.__value__)},hm:function(e){if(typeof e=="object"){var t=0;var r=false,n=false;for(var o in e){r=r|o==="__value__";n=n|o==="__wxspec__";t++;if(t>2)break}return t==2&&r&&n&&(e.__wxspec__==="m"||this.hm(e.__value__))}return false}};return new e}var A=o();function T(e){var t=e.split("\n "+" "+" "+" ");for(var r=0;r<t.length;++r){if(0==r)continue;if(")"===t[r][t[r].length-1])t[r]=t[r].replace(/\s\(.*\)$/,"");else t[r]="at anonymous function"}return t.join("\n "+" "+" "+" ")}function a(M){function m(e,t,r,n,o){var a=false;var i=e[0][1];var p,u,l,f,v,c;switch(i){case"?:":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):x(e[3],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"&&":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?x(e[2],t,r,n,o,a):A.rv(p);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"||":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)==="h";f=A.rv(p)?A.rv(p):x(e[2],t,r,n,o,a);f=l&&A.hn(f)==="n"?A.nh(f,"c"):f;return f;break;case"+":case"*":case"/":case"%":case"|":case"^":case"&":case"===":case"==":case"!=":case"!==":case">=":case"<=":case">":case"<":case"<<":case">>":p=x(e[1],t,r,n,o,a);u=x(e[2],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");switch(i){case"+":f=A.rv(p)+A.rv(u);break;case"*":f=A.rv(p)*A.rv(u);break;case"/":f=A.rv(p)/A.rv(u);break;case"%":f=A.rv(p)%A.rv(u);break;case"|":f=A.rv(p)|A.rv(u);break;case"^":f=A.rv(p)^A.rv(u);break;case"&":f=A.rv(p)&A.rv(u);break;case"===":f=A.rv(p)===A.rv(u);break;case"==":f=A.rv(p)==A.rv(u);break;case"!=":f=A.rv(p)!=A.rv(u);break;case"!==":f=A.rv(p)!==A.rv(u);break;case">=":f=A.rv(p)>=A.rv(u);break;case"<=":f=A.rv(p)<=A.rv(u);break;case">":f=A.rv(p)>A.rv(u);break;case"<":f=A.rv(p)<A.rv(u);break;case"<<":f=A.rv(p)<<A.rv(u);break;case">>":f=A.rv(p)>>A.rv(u);break;default:break}return l?A.nh(f,"c"):f;break;case"-":p=e.length===3?x(e[1],t,r,n,o,a):0;u=e.length===3?x(e[2],t,r,n,o,a):x(e[1],t,r,n,o,a);l=M&&(A.hn(p)==="h"||A.hn(u)==="h");f=l?A.rv(p)-A.rv(u):p-u;return l?A.nh(f,"c"):f;break;case"!":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=!A.rv(p);return l?A.nh(f,"c"):f;case"~":p=x(e[1],t,r,n,o,a);l=M&&A.hn(p)=="h";f=~A.rv(p);return l?A.nh(f,"c"):f;default:s("unrecognized op"+i)}}function x(e,t,r,n,o,a){var i=e[0];var p=false;if(typeof a!=="undefined")o.ap=a;if(typeof i==="object"){var u=i[0];var l,f,v,c,s,y,b,d,h,_,g;switch(u){case 2:return m(e,t,r,n,o);break;case 4:return x(e[1],t,r,n,o,p);break;case 5:switch(e.length){case 2:l=x(e[1],t,r,n,o,p);return M?[l]:[A.rv(l)];return[l];break;case 1:return[];break;default:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);l.push(M?v:A.rv(v));return l;break}break;case 6:l=x(e[1],t,r,n,o);var w=o.ap;h=A.hn(l)==="h";f=h?A.rv(l):l;o.is_affected|=h;if(M){if(f===null||typeof f==="undefined"){return h?A.nh(undefined,"e"):undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return h||_?A.nh(undefined,"e"):undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return h||_?g?y:A.nh(y,"e"):y}else{if(f===null||typeof f==="undefined"){return undefined}v=x(e[2],t,r,n,o,p);_=A.hn(v)==="h";c=_?A.rv(v):v;o.ap=w;o.is_affected|=_;if(c===null||typeof c==="undefined"||c==="__proto__"||c==="prototype"||c==="caller"){return undefined}y=f[c];if(typeof y==="function"&&!w)y=undefined;g=A.hn(y)==="h";o.is_affected|=g;return g?A.rv(y):y}case 7:switch(e[1][0]){case 11:o.is_affected|=A.hn(n)==="h";return n;case 3:b=A.rv(r);d=A.rv(t);v=e[1][1];if(n&&n.f&&n.f.hasOwnProperty(v)){l=n.f;o.ap=true}else{l=b&&b.hasOwnProperty(v)?r:d&&d.hasOwnProperty(v)?t:undefined}if(M){if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;y=h&&!g?A.nh(y,"e"):y;return y}}else{if(l){h=A.hn(l)==="h";f=h?A.rv(l):l;y=f[v];g=A.hn(y)==="h";o.is_affected|=h||g;return A.rv(y)}}return undefined}break;case 8:l={};l[e[1]]=x(e[2],t,r,n,o,p);return l;break;case 9:l=x(e[1],t,r,n,o,p);v=x(e[2],t,r,n,o,p);function O(e,t,r){var n,o;h=A.hn(e)==="h";_=A.hn(t)==="h";f=A.rv(e);c=A.rv(t);for(var a in c){if(r||!f.hasOwnProperty(a)){f[a]=M?_?A.nh(c[a],"e"):c[a]:A.rv(c[a])}}return e}var s=l;var j=true;if(typeof e[1][0]==="object"&&e[1][0][0]===10){l=v;v=s;j=false}if(typeof e[1][0]==="object"&&e[1][0][0]===10){var P={};return O(O(P,l,j),v,j)}else return O(l,v,j);break;case 10:l=x(e[1],t,r,n,o,p);l=M?l:A.rv(l);return l;break;case 12:var P;l=x(e[1],t,r,n,o);if(!o.ap){return M&&A.hn(l)==="h"?A.nh(P,"f"):P}var w=o.ap;v=x(e[2],t,r,n,o,p);o.ap=w;h=A.hn(l)==="h";_=N(v);f=A.rv(l);c=A.rv(v);snap_bb=K(c,"nv_");try{P=typeof f==="function"?K(f.apply(null,snap_bb)):undefined}catch(t){t.message=t.message.replace(/nv_/g,"");t.stack=t.stack.substring(0,t.stack.indexOf("\n",t.stack.lastIndexOf("at nv_")));t.stack=t.stack.replace(/\snv_/g," ");t.stack=T(t.stack);if(n.debugInfo){t.stack+="\n "+" "+" "+" at "+n.debugInfo[0]+":"+n.debugInfo[1]+":"+n.debugInfo[2];console.error(t)}P=undefined}return M&&(_||h)?A.nh(P,"f"):P}}else{if(i===3||i===1)return e[1];else if(i===11){var l="";for(var D=1;D<e.length;D++){var S=A.rv(x(e[D],t,r,n,o,p));l+=typeof S==="undefined"?"":S}return l}}}function e(e,t,r,n,o,a){if(e[0]=="11182016"){n.debugInfo=e[2];return x(e[1],t,r,n,o,a)}else{n.debugInfo=null;return x(e,t,r,n,o,a)}}return e}var f=a(true);var c=a(false);function i(e,t,r,n,o,a,i,p){{var u={is_affected:false};var l=f(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(a)||u.is_affected!=p){console.warn("A. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(a)+", "+p+" is expected")}}{var u={is_affected:false};var l=c(t,r,n,o,u);if(JSON.stringify(l)!=JSON.stringify(i)||u.is_affected!=p){console.warn("B. "+e+" get result "+JSON.stringify(l)+", "+u.is_affected+", but "+JSON.stringify(i)+", "+p+" is expected")}}}function y(e,t,r,n,o,a,i,p,u){var l=A.hn(e)==="n";var f=A.rv(n);var v=f.hasOwnProperty(i);var c=f.hasOwnProperty(p);var s=f[i];var y=f[p];var b=Object.prototype.toString.call(A.rv(e));var d=b[8];if(d==="N"&&b[10]==="l")d="X";var h;if(l){if(d==="A"){var _;for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");_=A.rv(e[g]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;var _;for(var O in e){f[i]=e[O];f[p]=l?O:A.nh(O,"h");_=A.rv(e[O]);var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<e.length;g++){f[i]=e[g];f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<e;g++){f[i]=g;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}else{var j=A.rv(e);var _,P;if(d==="A"){for(var g=0;g<j.length;g++){P=j[g];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?g:A.nh(g,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o)}}else if(d==="O"){var g=0;for(var O in j){P=j[O];P=A.hn(P)==="n"?A.nh(P,"h"):P;_=A.rv(P);f[i]=P;f[p]=l?O:A.nh(O,"h");var w=u&&_?u==="*this"?_:A.rv(_[u]):undefined;h=S(w);D(a,h);t(r,f,h,o);g++}}else if(d==="S"){for(var g=0;g<j.length;g++){P=A.nh(j[g],"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(e[g]+g);D(a,h);t(r,f,h,o)}}else if(d==="N"){for(var g=0;g<j;g++){P=A.nh(g,"h");f[i]=P;f[p]=l?g:A.nh(g,"h");h=S(g);D(a,h);t(r,f,h,o)}}else{}}if(v){f[i]=s}else{delete f[i]}if(c){f[p]=y}else{delete f[p]}}function N(e){if(A.hn(e)=="h")return true;if(typeof e!=="object")return false;for(var t in e){if(e.hasOwnProperty(t)){if(N(e[t]))return true}}return false}function b(e,t,r,n,o){var a=false;var i=K(n,"",2);if(o.ap&&i&&i.constructor===Function){t="$wxs:"+t;e.attr["$gdc"]=K}if(o.is_affected||N(n)){e.n.push(t);e.raw[t]=n}e.attr[t]=i}function d(e,t,r,n,o,a){a.opindex=r;var i={},p;var u=c(z[r],n,o,a,i);b(e,t,r,u,i)}function h(e,t,r,n,o,a,i){i.opindex=n;var p={},u;var l=c(e[n],o,a,i,p);b(t,r,n,l,p)}function p(e,t,r,n){n.opindex=e;var o={};var a=c(z[e],t,r,n,o);return a&&a.constructor===Function?undefined:a}function l(e,t,r,n,o){o.opindex=t;var a={};var i=c(e[t],r,n,o,a);return i&&i.constructor===Function?undefined:i}function _(e,t,r,n,o){var o=o||{};n.opindex=e;return f(z[e],t,r,n,o)}function w(e,t,r,n,o,a){var a=a||{};o.opindex=t;return f(e[t],r,n,o,a)}function O(e,t,r,n,o,a,i,p,u){var l={};var f=_(e,r,n,o);y(f,t,r,n,o,a,i,p,u)}function j(e,t,r,n,o,a,i,p,u,l){var f={};var v=w(e,t,n,o,a);y(v,r,n,o,a,i,p,u,l)}function P(e,t,r,n,o,a){var i=v(e);var p=0;for(var u=0;u<t.length;u+=2){if(p+t[u+1]<0){i.attr[t[u]]=true}else{d(i,t[u],p+t[u+1],n,o,a);if(p===0)p=t[u+1]}}for(var u=0;u<r.length;u+=2){if(p+r[u+1]<0){i.generics[r[u]]=""}else{var l=c(z[p+r[u+1]],n,o,a);if(l!="")l="wx-"+l;i.generics[r[u]]=l;if(p===0)p=r[u+1]}}return i}function M(e,t,r,n,o,a,i){var p=v(t);var u=0;for(var l=0;l<r.length;l+=2){if(u+r[l+1]<0){p.attr[r[l]]=true}else{h(e,p,r[l],u+r[l+1],o,a,i);if(u===0)u=r[l+1]}}for(var l=0;l<n.length;l+=2){if(u+n[l+1]<0){p.generics[n[l]]=""}else{var f=c(e[u+n[l+1]],o,a,i);if(f!="")f="wx-"+f;p.generics[n[l]]=f;if(u===0)u=n[l+1]}}return p}var m=function(){if(typeof __WXML_GLOBAL__==="undefined"||undefined===__WXML_GLOBAL__.wxs_nf_init){x();C();k();U();I();L();E();R();F()}if(typeof __WXML_GLOBAL__!=="undefined")__WXML_GLOBAL__.wxs_nf_init=true};var x=function(){Object.defineProperty(Object.prototype,"nv_constructor",{writable:true,value:"Object"});Object.defineProperty(Object.prototype,"nv_toString",{writable:true,value:function(){return"[object Object]"}})};var C=function(){Object.defineProperty(Function.prototype,"nv_constructor",{writable:true,value:"Function"});Object.defineProperty(Function.prototype,"nv_length",{get:function(){return this.length},set:function(){}});Object.defineProperty(Function.prototype,"nv_toString",{writable:true,value:function(){return"[function Function]"}})};var k=function(){Object.defineProperty(Array.prototype,"nv_toString",{writable:true,value:function(){return this.nv_join()}});Object.defineProperty(Array.prototype,"nv_join",{writable:true,value:function(e){e=undefined==e?",":e;var t="";for(var r=0;r<this.length;++r){if(0!=r)t+=e;if(null==this[r]||undefined==this[r])t+="";else if(typeof this[r]=="function")t+=this[r].nv_toString();else if(typeof this[r]=="object"&&this[r].nv_constructor==="Array")t+=this[r].nv_join();else t+=this[r].toString()}return t}});Object.defineProperty(Array.prototype,"nv_constructor",{writable:true,value:"Array"});Object.defineProperty(Array.prototype,"nv_concat",{writable:true,value:Array.prototype.concat});Object.defineProperty(Array.prototype,"nv_pop",{writable:true,value:Array.prototype.pop});Object.defineProperty(Array.prototype,"nv_push",{writable:true,value:Array.prototype.push});Object.defineProperty(Array.prototype,"nv_reverse",{writable:true,value:Array.prototype.reverse});Object.defineProperty(Array.prototype,"nv_shift",{writable:true,value:Array.prototype.shift});Object.defineProperty(Array.prototype,"nv_slice",{writable:true,value:Array.prototype.slice});Object.defineProperty(Array.prototype,"nv_sort",{writable:true,value:Array.prototype.sort});Object.defineProperty(Array.prototype,"nv_splice",{writable:true,value:Array.prototype.splice});Object.defineProperty(Array.prototype,"nv_unshift",{writable:true,value:Array.prototype.unshift});Object.defineProperty(Array.prototype,"nv_indexOf",{writable:true,value:Array.prototype.indexOf});Object.defineProperty(Array.prototype,"nv_lastIndexOf",{writable:true,value:Array.prototype.lastIndexOf});Object.defineProperty(Array.prototype,"nv_every",{writable:true,value:Array.prototype.every});Object.defineProperty(Array.prototype,"nv_some",{writable:true,value:Array.prototype.some});Object.defineProperty(Array.prototype,"nv_forEach",{writable:true,value:Array.prototype.forEach});Object.defineProperty(Array.prototype,"nv_map",{writable:true,value:Array.prototype.map});Object.defineProperty(Array.prototype,"nv_filter",{writable:true,value:Array.prototype.filter});Object.defineProperty(Array.prototype,"nv_reduce",{writable:true,value:Array.prototype.reduce});Object.defineProperty(Array.prototype,"nv_reduceRight",{writable:true,value:Array.prototype.reduceRight});Object.defineProperty(Array.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var U=function(){Object.defineProperty(String.prototype,"nv_constructor",{writable:true,value:"String"});Object.defineProperty(String.prototype,"nv_toString",{writable:true,value:String.prototype.toString});Object.defineProperty(String.prototype,"nv_valueOf",{writable:true,value:String.prototype.valueOf});Object.defineProperty(String.prototype,"nv_charAt",{writable:true,value:String.prototype.charAt});Object.defineProperty(String.prototype,"nv_charCodeAt",{writable:true,value:String.prototype.charCodeAt});Object.defineProperty(String.prototype,"nv_concat",{writable:true,value:String.prototype.concat});Object.defineProperty(String.prototype,"nv_indexOf",{writable:true,value:String.prototype.indexOf});Object.defineProperty(String.prototype,"nv_lastIndexOf",{writable:true,value:String.prototype.lastIndexOf});Object.defineProperty(String.prototype,"nv_localeCompare",{writable:true,value:String.prototype.localeCompare});Object.defineProperty(String.prototype,"nv_match",{writable:true,value:String.prototype.match});Object.defineProperty(String.prototype,"nv_replace",{writable:true,value:String.prototype.replace});Object.defineProperty(String.prototype,"nv_search",{writable:true,value:String.prototype.search});Object.defineProperty(String.prototype,"nv_slice",{writable:true,value:String.prototype.slice});Object.defineProperty(String.prototype,"nv_split",{writable:true,value:String.prototype.split});Object.defineProperty(String.prototype,"nv_substring",{writable:true,value:String.prototype.substring});Object.defineProperty(String.prototype,"nv_toLowerCase",{writable:true,value:String.prototype.toLowerCase});Object.defineProperty(String.prototype,"nv_toLocaleLowerCase",{writable:true,value:String.prototype.toLocaleLowerCase});Object.defineProperty(String.prototype,"nv_toUpperCase",{writable:true,value:String.prototype.toUpperCase});Object.defineProperty(String.prototype,"nv_toLocaleUpperCase",{writable:true,value:String.prototype.toLocaleUpperCase});Object.defineProperty(String.prototype,"nv_trim",{writable:true,value:String.prototype.trim});Object.defineProperty(String.prototype,"nv_length",{get:function(){return this.length},set:function(e){this.length=e}})};var I=function(){Object.defineProperty(Boolean.prototype,"nv_constructor",{writable:true,value:"Boolean"});Object.defineProperty(Boolean.prototype,"nv_toString",{writable:true,value:Boolean.prototype.toString});Object.defineProperty(Boolean.prototype,"nv_valueOf",{writable:true,value:Boolean.prototype.valueOf})};var L=function(){Object.defineProperty(Number,"nv_MAX_VALUE",{writable:false,value:Number.MAX_VALUE});Object.defineProperty(Number,"nv_MIN_VALUE",{writable:false,value:Number.MIN_VALUE});Object.defineProperty(Number,"nv_NEGATIVE_INFINITY",{writable:false,value:Number.NEGATIVE_INFINITY});Object.defineProperty(Number,"nv_POSITIVE_INFINITY",{writable:false,value:Number.POSITIVE_INFINITY});Object.defineProperty(Number.prototype,"nv_constructor",{writable:true,value:"Number"});Object.defineProperty(Number.prototype,"nv_toString",{writable:true,value:Number.prototype.toString});Object.defineProperty(Number.prototype,"nv_toLocaleString",{writable:true,value:Number.prototype.toLocaleString});Object.defineProperty(Number.prototype,"nv_valueOf",{writable:true,value:Number.prototype.valueOf});Object.defineProperty(Number.prototype,"nv_toFixed",{writable:true,value:Number.prototype.toFixed});Object.defineProperty(Number.prototype,"nv_toExponential",{writable:true,value:Number.prototype.toExponential});Object.defineProperty(Number.prototype,"nv_toPrecision",{writable:true,value:Number.prototype.toPrecision})};var E=function(){Object.defineProperty(Math,"nv_E",{writable:false,value:Math.E});Object.defineProperty(Math,"nv_LN10",{writable:false,value:Math.LN10});Object.defineProperty(Math,"nv_LN2",{writable:false,value:Math.LN2});Object.defineProperty(Math,"nv_LOG2E",{writable:false,value:Math.LOG2E});Object.defineProperty(Math,"nv_LOG10E",{writable:false,value:Math.LOG10E});Object.defineProperty(Math,"nv_PI",{writable:false,value:Math.PI});Object.defineProperty(Math,"nv_SQRT1_2",{writable:false,value:Math.SQRT1_2});Object.defineProperty(Math,"nv_SQRT2",{writable:false,value:Math.SQRT2});Object.defineProperty(Math,"nv_abs",{writable:false,value:Math.abs});Object.defineProperty(Math,"nv_acos",{writable:false,value:Math.acos});Object.defineProperty(Math,"nv_asin",{writable:false,value:Math.asin});Object.defineProperty(Math,"nv_atan",{writable:false,value:Math.atan});Object.defineProperty(Math,"nv_atan2",{writable:false,value:Math.atan2});Object.defineProperty(Math,"nv_ceil",{writable:false,value:Math.ceil});Object.defineProperty(Math,"nv_cos",{writable:false,value:Math.cos});Object.defineProperty(Math,"nv_exp",{writable:false,value:Math.exp});Object.defineProperty(Math,"nv_floor",{writable:false,value:Math.floor});Object.defineProperty(Math,"nv_log",{writable:false,value:Math.log});Object.defineProperty(Math,"nv_max",{writable:false,value:Math.max});Object.defineProperty(Math,"nv_min",{writable:false,value:Math.min});Object.defineProperty(Math,"nv_pow",{writable:false,value:Math.pow});Object.defineProperty(Math,"nv_random",{writable:false,value:Math.random});Object.defineProperty(Math,"nv_round",{writable:false,value:Math.round});Object.defineProperty(Math,"nv_sin",{writable:false,value:Math.sin});Object.defineProperty(Math,"nv_sqrt",{writable:false,value:Math.sqrt});Object.defineProperty(Math,"nv_tan",{writable:false,value:Math.tan})};var R=function(){Object.defineProperty(Date.prototype,"nv_constructor",{writable:true,value:"Date"});Object.defineProperty(Date,"nv_parse",{writable:true,value:Date.parse});Object.defineProperty(Date,"nv_UTC",{writable:true,value:Date.UTC});Object.defineProperty(Date,"nv_now",{writable:true,value:Date.now});Object.defineProperty(Date.prototype,"nv_toString",{writable:true,value:Date.prototype.toString});Object.defineProperty(Date.prototype,"nv_toDateString",{writable:true,value:Date.prototype.toDateString});Object.defineProperty(Date.prototype,"nv_toTimeString",{writable:true,value:Date.prototype.toTimeString});Object.defineProperty(Date.prototype,"nv_toLocaleString",{writable:true,value:Date.prototype.toLocaleString});Object.defineProperty(Date.prototype,"nv_toLocaleDateString",{writable:true,value:Date.prototype.toLocaleDateString});Object.defineProperty(Date.prototype,"nv_toLocaleTimeString",{writable:true,value:Date.prototype.toLocaleTimeString});Object.defineProperty(Date.prototype,"nv_valueOf",{writable:true,value:Date.prototype.valueOf});Object.defineProperty(Date.prototype,"nv_getTime",{writable:true,value:Date.prototype.getTime});Object.defineProperty(Date.prototype,"nv_getFullYear",{writable:true,value:Date.prototype.getFullYear});Object.defineProperty(Date.prototype,"nv_getUTCFullYear",{writable:true,value:Date.prototype.getUTCFullYear});Object.defineProperty(Date.prototype,"nv_getMonth",{writable:true,value:Date.prototype.getMonth});Object.defineProperty(Date.prototype,"nv_getUTCMonth",{writable:true,value:Date.prototype.getUTCMonth});Object.defineProperty(Date.prototype,"nv_getDate",{writable:true,value:Date.prototype.getDate});Object.defineProperty(Date.prototype,"nv_getUTCDate",{writable:true,value:Date.prototype.getUTCDate});Object.defineProperty(Date.prototype,"nv_getDay",{writable:true,value:Date.prototype.getDay});Object.defineProperty(Date.prototype,"nv_getUTCDay",{writable:true,value:Date.prototype.getUTCDay});Object.defineProperty(Date.prototype,"nv_getHours",{writable:true,value:Date.prototype.getHours});Object.defineProperty(Date.prototype,"nv_getUTCHours",{writable:true,value:Date.prototype.getUTCHours});Object.defineProperty(Date.prototype,"nv_getMinutes",{writable:true,value:Date.prototype.getMinutes});Object.defineProperty(Date.prototype,"nv_getUTCMinutes",{writable:true,value:Date.prototype.getUTCMinutes});Object.defineProperty(Date.prototype,"nv_getSeconds",{writable:true,value:Date.prototype.getSeconds});Object.defineProperty(Date.prototype,"nv_getUTCSeconds",{writable:true,value:Date.prototype.getUTCSeconds});Object.defineProperty(Date.prototype,"nv_getMilliseconds",{writable:true,value:Date.prototype.getMilliseconds});Object.defineProperty(Date.prototype,"nv_getUTCMilliseconds",{writable:true,value:Date.prototype.getUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_getTimezoneOffset",{writable:true,value:Date.prototype.getTimezoneOffset});Object.defineProperty(Date.prototype,"nv_setTime",{writable:true,value:Date.prototype.setTime});Object.defineProperty(Date.prototype,"nv_setMilliseconds",{writable:true,value:Date.prototype.setMilliseconds});Object.defineProperty(Date.prototype,"nv_setUTCMilliseconds",{writable:true,value:Date.prototype.setUTCMilliseconds});Object.defineProperty(Date.prototype,"nv_setSeconds",{writable:true,value:Date.prototype.setSeconds});Object.defineProperty(Date.prototype,"nv_setUTCSeconds",{writable:true,value:Date.prototype.setUTCSeconds});Object.defineProperty(Date.prototype,"nv_setMinutes",{writable:true,value:Date.prototype.setMinutes});Object.defineProperty(Date.prototype,"nv_setUTCMinutes",{writable:true,value:Date.prototype.setUTCMinutes});Object.defineProperty(Date.prototype,"nv_setHours",{writable:true,value:Date.prototype.setHours});Object.defineProperty(Date.prototype,"nv_setUTCHours",{writable:true,value:Date.prototype.setUTCHours});Object.defineProperty(Date.prototype,"nv_setDate",{writable:true,value:Date.prototype.setDate});Object.defineProperty(Date.prototype,"nv_setUTCDate",{writable:true,value:Date.prototype.setUTCDate});Object.defineProperty(Date.prototype,"nv_setMonth",{writable:true,value:Date.prototype.setMonth});Object.defineProperty(Date.prototype,"nv_setUTCMonth",{writable:true,value:Date.prototype.setUTCMonth});Object.defineProperty(Date.prototype,"nv_setFullYear",{writable:true,value:Date.prototype.setFullYear});Object.defineProperty(Date.prototype,"nv_setUTCFullYear",{writable:true,value:Date.prototype.setUTCFullYear});Object.defineProperty(Date.prototype,"nv_toUTCString",{writable:true,value:Date.prototype.toUTCString});Object.defineProperty(Date.prototype,"nv_toISOString",{writable:true,value:Date.prototype.toISOString});Object.defineProperty(Date.prototype,"nv_toJSON",{writable:true,value:Date.prototype.toJSON})};var F=function(){Object.defineProperty(RegExp.prototype,"nv_constructor",{writable:true,value:"RegExp"});Object.defineProperty(RegExp.prototype,"nv_exec",{writable:true,value:RegExp.prototype.exec});Object.defineProperty(RegExp.prototype,"nv_test",{writable:true,value:RegExp.prototype.test});Object.defineProperty(RegExp.prototype,"nv_toString",{writable:true,value:RegExp.prototype.toString});Object.defineProperty(RegExp.prototype,"nv_source",{get:function(){return this.source},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_global",{get:function(){return this.global},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_ignoreCase",{get:function(){return this.ignoreCase},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_multiline",{get:function(){return this.multiline},set:function(){}});Object.defineProperty(RegExp.prototype,"nv_lastIndex",{get:function(){return this.lastIndex},set:function(e){this.lastIndex=e}})};m();var J=function(){var e=Array.prototype.slice.call(arguments);e.unshift(Date);return new(Function.prototype.bind.apply(Date,e))};var B=function(){var e=Array.prototype.slice.call(arguments);e.unshift(RegExp);return new(Function.prototype.bind.apply(RegExp,e))};var Y={};Y.nv_log=function(){var e="WXSRT:";for(var t=0;t<arguments.length;++t)e+=arguments[t]+" ";console.log(e)};var G=parseInt,X=parseFloat,H=isNaN,V=isFinite,$=decodeURI,W=decodeURIComponent,Q=encodeURI,q=encodeURIComponent;function K(e,t,r){e=A.rv(e);if(e===null||e===undefined)return e;if(typeof e==="string"||typeof e==="boolean"||typeof e==="number")return e;if(e.constructor===Object){var n={};for(var o in e)if(Object.prototype.hasOwnProperty.call(e,o))if(undefined===t)n[o.substring(3)]=K(e[o],t,r);else n[t+o]=K(e[o],t,r);return n}if(e.constructor===Array){var n=[];for(var a=0;a<e.length;a++)n.push(K(e[a],t,r));return n}if(e.constructor===Date){var n=new Date;n.setTime(e.getTime());return n}if(e.constructor===RegExp){var i="";if(e.global)i+="g";if(e.ignoreCase)i+="i";if(e.multiline)i+="m";return new RegExp(e.source,i)}if(r&&typeof e==="function"){if(r==1)return K(e(),undefined,2);if(r==2)return e}return null}var Z={};Z.nv_stringify=function(e){JSON.stringify(e);return JSON.stringify(K(e))};Z.nv_parse=function(e){if(e===undefined)return undefined;var t=JSON.parse(e);return K(t,"nv_")};function ee(e,t,r,n){e.extraAttr={t_action:t,t_rawid:r};if(typeof n!="undefined")e.extraAttr.t_cid=n}function te(){if(typeof __globalThis.__webview_engine_version__=="undefined")return 0;return __globalThis.__webview_engine_version__}function re(e,t,r,n,o,a){var i=ne(t,r,n);if(i)e.push(i);else{e.push("");u(n+":import:"+o+":"+a+": Path `"+t+"` not found from `"+n+"`.")}}function ne(e,t,r){if(e[0]!="/"){var n=r.split("/");n.pop();var o=e.split("/");for(var a=0;a<o.length;a++){if(o[a]=="..")n.pop();else if(!o[a]||o[a]==".")continue;else n.push(o[a])}e=n.join("/")}if(r[0]=="."&&e[0]=="/")e="."+e;if(t[e])return e;if(t[e+".wxml"])return e+".wxml"}function oe(e,t,r,n){if(!t)return;if(n[e][t])return n[e][t];for(var o=r[e].i.length-1;o>=0;o--){if(r[e].i[o]&&n[r[e].i[o]][t])return n[r[e].i[o]][t]}for(var o=r[e].ti.length-1;o>=0;o--){var a=ne(r[e].ti[o],r,e);if(a&&n[a][t])return n[a][t]}var i=ae(r,e);for(var o=0;o<i.length;o++){if(i[o]&&n[i[o]][t])return n[i[o]][t]}for(var p=r[e].j.length-1;p>=0;p--)if(r[e].j[p]){for(var a=r[r[e].j[p]].ti.length-1;a>=0;a--){var u=ne(r[r[e].j[p]].ti[a],r,e);if(u&&n[u][t]){return n[u][t]}}}}function ae(e,t){if(!t)return[];if($gaic[t]){return $gaic[t]}var r=[],n=[],o=0,a=0,i={},p={};n.push(t);p[t]=true;a++;while(o<a){var u=n[o++];for(var l=0;l<e[u].ic.length;l++){var f=e[u].ic[l];var v=ne(f,e,u);if(v&&!p[v]){p[v]=true;n.push(v);a++}}for(var l=0;u!=t&&l<e[u].ti.length;l++){var c=e[u].ti[l];var s=ne(c,e,u);if(s&&!i[s]){i[s]=true;r.push(s)}}}$gaic[t]=r;return r}var ie={};function pe(e,t,r,n,o,a,i){var p=ne(e,t,r);t[r].j.push(p);if(p){if(ie[p]){u("-1:include:-1:-1: `"+e+"` is being included in a loop, will be stop.");return}ie[p]=true;try{t[p].f(n,o,a,i)}catch(n){}ie[p]=false}else{u(r+":include:-1:-1: Included path `"+e+"` not found from `"+r+"`.")}}function ue(e,t,r,n){u(t+":template:"+r+":"+n+": Template `"+e+"` not found.")}function le(e){var t=false;delete e.properities;delete e.n;if(e.children){do{t=false;var r=[];for(var n=0;n<e.children.length;n++){var o=e.children[n];if(o.tag=="virtual"){t=true;for(var a=0;o.children&&a<o.children.length;a++){r.push(o.children[a])}}else{r.push(o)}}e.children=r}while(t);for(var n=0;n<e.children.length;n++){le(e.children[n])}}return e}function fe(e){if(e.tag=="wx-wx-scope"){e.tag="virtual";e.wxCkey="11";e["wxScopeData"]=e.attr["wx:scope-data"];delete e.n;delete e.raw;delete e.generics;delete e.attr}for(var t=0;e.children&&t<e.children.length;t++){fe(e.children[t])}return e}return{a:D,b:S,c:v,d:e,e:t,f:u,g:r,h:s,i:n,j:o,k:A,l:T,m:a,n:f,o:c,p:i,q:y,r:N,s:b,t:d,u:h,v:p,w:l,x:_,y:w,z:O,A:j,B:P,C:M,D:J,E:B,F:Y,G:G,H:X,I:H,J:V,K:$,L:W,M:Q,N:q,O:K,P:Z,Q:ee,R:te,S:re,T:ne,U:oe,V:ae,W:ie,X:pe,Y:ue,Z:le,aa:fe}}()});Object.freeze(__g);g="";__wxCodeSpace__.addComponentStaticConfig('search/components/component-before-search/before-search',{"component":true,"usingComponents":{"search-rank":"../component-search-rank/search-rank"}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-filter/filter',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-observer/observer',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-promotion-toast/promotion-toast',{"component":true,"usingComponents":{"styled-text":"../component-styled-text/styled-text"}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-search-bar/search-bar',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-search-rank/search-rank',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-search-result-v6/search-result-v6',{"component":true,"usingComponents":{"tag-v6":"../component-tag-v6/tag-v6","tabs":"../component-tabs/tabs","midas":"../../../components/midas/index","styled-text":"../component-styled-text/styled-text","promotion-toast":"../component-promotion-toast/promotion-toast","waterfall":"../component-waterfall/waterfall"}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-search-result/search-result',{"component":true,"usingComponents":{"midas":"../../../components/midas/index","component-img":"../../../index/components/component-img/index","styled-text":"../component-styled-text/styled-text","observer":"../component-observer/observer","filter":"../component-filter/filter","component-tips-apply":"../component-tips-apply/index"}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-styled-text/styled-text',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-sug-bus/bus',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-sug-hotel/hotel',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-sug-list/sug-list',{"component":true,"usingComponents":{"styled-text":"../component-styled-text/styled-text","component-img":"../../../index/components/component-img/index","hotel":"../component-sug-hotel/hotel","train":"../component-sug-train/train","plan":"../component-sug-plan/plan","bus":"../component-sug-bus/bus"}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-sug-plan/plan',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-sug-train/train',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-tabs/tabs',{"component":true,"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-tag-v6/tag-v6',{"component":true,"usingComponents":{"styled-text":"../component-styled-text/styled-text"}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-tips-apply/index',{"component":true,"usingComponents":{"component-tips":"../component-tips/index"}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-tips/index',{"component":true,"usingComponents":{"styled-text":"../component-styled-text/styled-text"}});__wxCodeSpace__.addComponentStaticConfig('search/components/component-waterfall/waterfall',{"component":true,"usingComponents":{"tag-v6":"../component-tag-v6/tag-v6","midas":"../../../components/midas/index","styled-text":"../component-styled-text/styled-text"}});__wxCodeSpace__.addComponentStaticConfig('search/pages/before-search/before-search',{"navigationBarTitleText":"美团","navigationStyle":"custom","usingComponents":{"search-bar":"../../components/component-search-bar/search-bar","before-search":"../../components/component-before-search/before-search","sug-list":"../../components/component-sug-list/sug-list","weapp-comp-privacy":"../../../privacy/components/index"}});__wxCodeSpace__.addComponentStaticConfig('search/pages/city/city',{"usingComponents":{}});__wxCodeSpace__.addComponentStaticConfig('search/pages/search/search',{"navigationBarTitleText":"美团","navigationStyle":"custom","usingComponents":{"search-bar":"../../components/component-search-bar/search-bar","search-result-v6":"../../components/component-search-result-v6/search-result-v6","search-result":"../../components/component-search-result/search-result","sug-list":"../../components/component-sug-list/sug-list","weapp-comp-privacy":"../../../privacy/components/index"}});__wxCodeSpace__.addTemplateDependencies("search/components/component-before-search/before-search",["search/tpls/label/label"]);__wxCodeSpace__.addTemplateDependencies("search/components/component-search-result-v6/search-result-v6",["search/tpls/search-result/common","search/tpls/search-result/search-result-v6"]);__wxCodeSpace__.addTemplateDependencies("search/components/component-search-result/search-result",["search/tpls/search-result/common","search/tpls/search-result/search-result"]);__wxCodeSpace__.addTemplateDependencies("search/components/component-waterfall/waterfall",["search/tpls/search-result/search-result-v6"]);__wxCodeSpace__.addTemplateDependencies("search/pages/search/search",["search/tpls/search-result/search-result"]);__wxCodeSpace__.addTemplateDependencies("search/tpls/search-result/search-result",["search/tpls/icon/icon","search/tpls/label/label"]);/*v0.5vv_20211229_syb_scopedata*/global.__wcc_version__='v0.5vv_20211229_syb_scopedata';global.__wcc_version_info__={"customComponents":true,"fixZeroRpx":true,"propValueDeepCopy":false};
var $gwxc
var $gaic={}
$gwx80=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80 || [];
function gz$gwx80_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_1)return __WXML_GLOBAL__.ops_cached.$gwx80_1
__WXML_GLOBAL__.ops_cached.$gwx80_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'score-tpl-jianbian'])
Z([[7],[3,'scoreArr']])
Z(z[1])
Z([3,'index'])
Z([[2,'==='],[[7],[3,'item']],[1,0]])
Z([3,'score-star-icon'])
Z([3,'https://p0.meituan.net/travelcube/2b10765f9087e87a8b48795d27c529331832.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'item']],[1,1]]])
Z(z[5])
Z([3,'https://p1.meituan.net/travelcube/b69d63faec9671a1a2d72c2b0ecc5649622.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,0]],[[2,'==='],[[7],[3,'item']],[1,2]]])
Z(z[5])
Z([3,'https://p1.meituan.net/travelcube/7b1c7d586e5fd7c0e99d87b372b24df1807.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,1]],[[2,'==='],[[7],[3,'item']],[1,1]]])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/f5e913d00e98b2229da0751a778286fc637.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,1]],[[2,'==='],[[7],[3,'item']],[1,2]]])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/b38b1ae9245ac689abccc11ce04bcfd8783.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,2]],[[2,'==='],[[7],[3,'item']],[1,1]]])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/da7f909243236acd7452e12f844702de626.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,2]],[[2,'==='],[[7],[3,'item']],[1,2]]])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/2e7ff5280a2606b3fb082ac300626046789.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,3]],[[2,'==='],[[7],[3,'item']],[1,1]]])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/f5aa4bc3b60b2f99e734809c8b308e4d633.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,3]],[[2,'==='],[[7],[3,'item']],[1,2]]])
Z(z[5])
Z([3,'https://p0.meituan.net/travelcube/06a4e7713a82716580bde8b53131b4f9793.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,4]],[[2,'==='],[[7],[3,'item']],[1,1]]])
Z(z[5])
Z([3,'https://p1.meituan.net/travelcube/c9b53e1745431fef949be760be847182636.png'])
Z([[2,'&&'],[[2,'==='],[[7],[3,'index']],[1,4]],[[2,'==='],[[7],[3,'item']],[1,2]]])
Z(z[5])
Z([3,'https://p1.meituan.net/travelcube/e44ee785aa8b27fe86ee73e4178d4c5a795.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx80_1);return __WXML_GLOBAL__.ops_cached.$gwx80_1
}
function gz$gwx80_2(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_2)return __WXML_GLOBAL__.ops_cached.$gwx80_2
__WXML_GLOBAL__.ops_cached.$gwx80_2=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'label'])
Z([[6],[[7],[3,'item']],[3,'query']])
Z([3,'onLabelTap'])
Z(z[0])
Z([[7],[3,'item']])
Z([3,'true'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'label-icon'])
Z(z[6])
})(__WXML_GLOBAL__.ops_cached.$gwx80_2);return __WXML_GLOBAL__.ops_cached.$gwx80_2
}
function gz$gwx80_3(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_3)return __WXML_GLOBAL__.ops_cached.$gwx80_3
__WXML_GLOBAL__.ops_cached.$gwx80_3=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noresult-tpl'])
Z([3,'NoResult'])
Z([3,'no-result'])
Z([3,'no-result-top clearfix'])
Z([3,'no-result-icon'])
Z([3,'https://p1.meituan.net/wxapp/2846542f4c690a624a17f57ca9c716cb990.png'])
Z([[2,'&&'],[[7],[3,'recommendResult']],[[6],[[7],[3,'recommendResult']],[3,'length']]])
Z(z[6])
Z([[8],'recommendResult',[[7],[3,'recommendResult']]])
Z([3,'more-offer'])
Z([3,'no-result-mid-image'])
Z([3,'aspectFit'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/empty-data.png'])
Z([3,'loading'])
})(__WXML_GLOBAL__.ops_cached.$gwx80_3);return __WXML_GLOBAL__.ops_cached.$gwx80_3
}
function gz$gwx80_4(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_4)return __WXML_GLOBAL__.ops_cached.$gwx80_4
__WXML_GLOBAL__.ops_cached.$gwx80_4=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'common-header-image'])
Z(z[0])
Z([a,[3,'height: '],[[2,'?:'],[[2,'<'],[[2,'/'],[[6],[[7],[3,'newHeaderImage']],[3,'height']],[[6],[[7],[3,'newHeaderImage']],[3,'width']]],[1,1]],[1,'126'],[1,'168']],[3,'rpx']])
Z([3,'header-image'])
Z([3,'aspectFill'])
Z([[2,'||'],[[12],[[6],[[7],[3,'wxsContext']],[3,'formatImageUrl']],[[5],[[5],[[5],[[6],[[7],[3,'newHeaderImage']],[3,'url']]],[1,200]],[1,200]]],[[12],[[6],[[7],[3,'wxsContext']],[3,'getPlaceholderImg']],[[5]]]])
Z([1,true])
Z([[6],[[6],[[7],[3,'adInfo']],[3,'image']],[3,'url']])
Z([3,'ad-info'])
Z(z[7])
Z([a,[3,' bottom: '],[[2,'?:'],[[6],[[7],[3,'bottomHeaderImageTag']],[3,'text']],[1,44],[1,8]],[3,'rpx; width: '],[[2,'*'],[[6],[[6],[[7],[3,'adInfo']],[3,'image']],[3,'width']],[1,2]],[3,'rpx; height: '],[[2,'*'],[[6],[[6],[[7],[3,'adInfo']],[3,'image']],[3,'height']],[1,2]],[3,'rpx; ']])
Z([[6],[[7],[3,'bottomHeaderImageTag']],[3,'text']])
Z([[7],[3,'headerImageTag']])
Z([3,'header-image-tag'])
Z([3,'heightFix'])
Z([[6],[[6],[[7],[3,'headerImageTag']],[3,'image']],[3,'url']])
Z([a,[3,' width: '],[[2,'||'],[[2,'*'],[[6],[[6],[[7],[3,'headerImageTag']],[3,'image']],[3,'width']],[1,2]],[1,'']],z[10][5],[[2,'||'],[[2,'*'],[[6],[[6],[[7],[3,'headerImageTag']],[3,'image']],[3,'height']],[1,2]],[1,'']],z[10][7]])
Z([3,'common-row-title'])
Z([[7],[3,'title']])
Z(z[17])
Z([3,'title'])
Z([1,1])
Z([[6],[[7],[3,'title']],[3,'text']])
Z([[2,'>'],[[6],[[7],[3,'titleTags']],[3,'length']],[1,0]])
Z([[7],[3,'titleTags']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([3,'title-tag'])
Z(z[26])
Z([[2,'>'],[[6],[[7],[3,'businessTypes']],[3,'length']],[1,0]])
Z([[7],[3,'businessTypes']])
Z(z[25])
Z(z[26])
Z([3,'title-type'])
Z(z[26])
Z([a,[3,'width: '],[[2,'*'],[[6],[[7],[3,'item']],[3,'width']],[1,2]],z[10][5],[[2,'*'],[[6],[[7],[3,'item']],[3,'height']],[1,2]],z[2][3]])
Z([3,'common-double-row-title'])
Z(z[36])
Z([3,'left-title'])
Z([[2,'!'],[[6],[[12],[[6],[[7],[3,'wxsContext']],[3,'splitTitle']],[[5],[[7],[3,'templateItem']]]],[1,1]]])
Z([[6],[[12],[[6],[[7],[3,'wxsContext']],[3,'splitTitle']],[[5],[[7],[3,'templateItem']]]],[1,1]])
Z(z[30])
Z(z[25])
Z(z[26])
Z(z[27])
Z(z[26])
Z([a,z[35][1],z[35][2],z[10][5],z[35][4],z[2][3]])
Z([3,'common-row-score'])
Z(z[47])
Z([3,'left-score'])
Z([[2,'?:'],[[7],[3,'reviewScore']],[1,''],[1,'margin-left: -12rpx;']])
Z([[6],[[6],[[7],[3,'reviewScore']],[3,'image']],[3,'url']])
Z([3,'star'])
Z(z[51])
Z([a,[3,' height: '],[[2,'*'],[[6],[[6],[[7],[3,'reviewScore']],[3,'image']],[3,'height']],[1,2]],z[10][3],[[2,'*'],[[6],[[6],[[7],[3,'reviewScore']],[3,'image']],[3,'width']],[1,2]],z[10][7]])
Z([[6],[[7],[3,'reviewScore']],[3,'score']])
Z([[6],[[7],[3,'reviewScore']],[3,'defaultDesc']])
Z([[2,'&&'],[[2,'==='],[[7],[3,'templateName']],[1,'miniprogram_zong']],[[7],[3,'poiAddress']]])
Z([[7],[3,'commentCount']])
Z([[7],[3,'sales']])
Z([[7],[3,'price']])
Z([[2,'&&'],[[2,'!=='],[[7],[3,'templateName']],[1,'search_dz_header84_bottom_text_price_left']],[[2,'!=='],[[7],[3,'templateName']],[1,'miniprogram_zongV2']]])
Z([3,'right-distance'])
Z([a,[3,'flex-shrink: '],[[2,'?:'],[[2,'==='],[[7],[3,'templateName']],[1,'miniprogram_zong']],[1,0],[1,1]]])
Z([[7],[3,'deliveryTime']])
Z([[7],[3,'distance']])
Z([3,'wm_eatery_zong'])
Z([3,'onItemTapV6'])
Z([a,[3,'wm_eatery_zong-container '],[[7],[3,'gatherItemId']],[3,' observe-container '],[[2,'?:'],[[7],[3,'poiClosed']],[1,'poi-closed'],[1,'']]])
Z([[7],[3,'gatherIndex']])
Z([[7],[3,'templateIndex']])
Z([3,'Item'])
Z([[10],[[7],[3,'templateItem']]])
Z(z[0])
Z([3,'right'])
Z(z[72])
Z(z[17])
Z(z[72])
Z(z[47])
Z([[2,'||'],[[7],[3,'deliveryTags']],[[7],[3,'deliveryLabel']]])
Z([3,'row-delivery'])
Z([[7],[3,'deliveryTags']])
Z(z[25])
Z([3,'delivery-tag'])
Z(z[21])
Z(z[21])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([[7],[3,'deliveryLabel']])
Z([[2,'||'],[[7],[3,'typeSummary']],[[7],[3,'area']]])
Z([3,'row-type-area'])
Z([[7],[3,'typeSummary']])
Z([[7],[3,'area']])
Z([[7],[3,'poiAddress']])
Z([[12],[[6],[[7],[3,'wxsContext']],[3,'concatFeatures']],[[5],[[7],[3,'featureTags']]]])
Z([3,'feature-tags'])
Z(z[21])
Z(z[21])
Z(z[93])
Z([[7],[3,'evaluate']])
Z(z[94])
Z(z[21])
Z(z[21])
Z(z[98])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'descriptions']],[3,'length']],[1,0]],[[7],[3,'businessInfo']]])
Z([3,'row-descriptions'])
Z([[7],[3,'businessInfo']])
Z(z[105])
Z([[7],[3,'descriptions']])
Z(z[25])
Z([[7],[3,'item']])
Z([[2,'>'],[[6],[[7],[3,'discountTags']],[3,'length']],[1,0]])
Z([[7],[3,'discountTags']])
Z(z[25])
Z(z[109])
Z([[2,'>'],[[6],[[7],[3,'elements']],[3,'length']],[1,0]])
Z([3,'elementIndex'])
Z([3,'element'])
Z([[7],[3,'elements']])
Z(z[115])
Z([[2,'<'],[[7],[3,'elementIndex']],[[6],[[7],[3,'templateOptions']],[3,'elementsShowLimit']]])
Z([3,'onElementTapV6'])
Z([3,'element-container observe-container'])
Z([[7],[3,'elementIndex']])
Z(z[69])
Z(z[70])
Z([3,'Element'])
Z([3,'element-header'])
Z([[2,'&&'],[[6],[[7],[3,'element']],[3,'headerImageTag']],[[6],[[6],[[7],[3,'element']],[3,'headerImageTag']],[3,'image']]])
Z(z[4])
Z([[2,'||'],[[12],[[6],[[7],[3,'wxsContext']],[3,'formatImageUrl']],[[5],[[6],[[6],[[6],[[7],[3,'element']],[3,'headerImageTag']],[3,'image']],[3,'url']]]],[[12],[[6],[[7],[3,'wxsContext']],[3,'getPlaceholderImg']],[[5]]]])
Z([a,[3,' position: absolute; width: '],[[2,'*'],[[6],[[6],[[6],[[7],[3,'element']],[3,'headerImageTag']],[3,'image']],[3,'width']],[1,2]],z[10][5],[[2,'*'],[[6],[[6],[[6],[[7],[3,'element']],[3,'headerImageTag']],[3,'image']],[3,'height']],[1,2]],z[10][7]])
Z(z[3])
Z(z[4])
Z([[2,'||'],[[12],[[6],[[7],[3,'wxsContext']],[3,'formatImageUrl']],[[5],[[5],[[5],[[6],[[6],[[7],[3,'element']],[3,'newHeaderImage']],[3,'url']]],[1,306]],[1,228]]],[[12],[[6],[[7],[3,'wxsContext']],[3,'getPlaceholderImg']],[[5]]]])
Z([[2,'&&'],[[6],[[7],[3,'element']],[3,'headerImageTag']],[[6],[[6],[[7],[3,'element']],[3,'headerImageTag']],[3,'text']]])
Z([3,'max-height'])
Z(z[21])
Z([[2,'||'],[[6],[[6],[[7],[3,'element']],[3,'headerImageTag']],[3,'text']],[1,'']])
Z([[6],[[7],[3,'element']],[3,'headerImageBottomCover']])
Z(z[21])
Z([[2,'||'],[[6],[[6],[[7],[3,'element']],[3,'headerImageBottomCover']],[3,'text']],[1,'']])
Z([[6],[[7],[3,'element']],[3,'title']])
Z(z[21])
Z(z[21])
Z([[2,'||'],[[6],[[6],[[7],[3,'element']],[3,'title']],[3,'text']],[1,'']])
Z([[6],[[7],[3,'element']],[3,'price']])
Z([3,'element-price'])
Z(z[145])
Z(z[21])
Z(z[21])
Z([[2,'||'],[[6],[[6],[[7],[3,'element']],[3,'price']],[3,'text']],[1,'']])
Z([[6],[[7],[3,'element']],[3,'stock']])
Z(z[21])
Z(z[21])
Z([[2,'||'],[[6],[[6],[[7],[3,'element']],[3,'stock']],[3,'text']],[1,'']])
Z([[6],[[7],[3,'element']],[3,'originPrice']])
Z(z[21])
Z(z[21])
Z([[2,'||'],[[6],[[6],[[7],[3,'element']],[3,'originPrice']],[3,'text']],[1,'']])
Z([3,'miniprogram_wm'])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'templateItem']]],[[8],'gatherItemId',[[7],[3,'gatherItemId']]]],[[8],'gatherIndex',[[7],[3,'gatherIndex']]]],[[8],'templateIndex',[[7],[3,'templateIndex']]]],[[8],'templateItem',[[7],[3,'templateItem']]]],[[8],'templateOptions',[[7],[3,'templateOptions']]]])
Z(z[66])
Z([3,'miniprogram_eatery'])
Z(z[160])
Z(z[66])
Z([3,'miniprogram_zong'])
Z(z[67])
Z([a,[3,'miniprogram_zong-container '],z[68][2],z[68][3],z[68][4]])
Z(z[69])
Z(z[70])
Z(z[71])
Z([3,'top'])
Z(z[72])
Z(z[0])
Z(z[74])
Z(z[72])
Z(z[17])
Z(z[72])
Z(z[47])
Z(z[88])
Z(z[89])
Z(z[90])
Z(z[91])
Z([[2,'>'],[[6],[[7],[3,'descriptions']],[3,'length']],[1,0]])
Z(z[107])
Z(z[25])
Z(z[109])
Z(z[98])
Z(z[94])
Z(z[21])
Z(z[21])
Z(z[98])
Z([[7],[3,'specialEntranceItem']])
Z([3,'special-entrance'])
Z([3,'left-icon'])
Z([[6],[[7],[3,'specialEntranceItem']],[3,'image']])
Z([3,'middle-info'])
Z(z[21])
Z(z[21])
Z([[6],[[7],[3,'specialEntranceItem']],[3,'text']])
Z([3,'right-icon'])
Z([[6],[[7],[3,'specialEntranceItem']],[3,'rightIconUrl']])
Z(z[114])
Z([3,'bottom'])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[115])
Z([[2,'||'],[[2,'<'],[[7],[3,'elementIndex']],[[2,'||'],[[6],[[7],[3,'elementShowRule']],[3,'showSize']],[1,2]]],[[7],[3,'unfolded']]])
Z(z[120])
Z(z[121])
Z(z[122])
Z(z[69])
Z(z[70])
Z(z[125])
Z([3,'left'])
Z(z[145])
Z([3,'price'])
Z(z[21])
Z([[6],[[6],[[7],[3,'element']],[3,'price']],[3,'text']])
Z(z[155])
Z([3,'origin-price'])
Z(z[21])
Z([[6],[[6],[[7],[3,'element']],[3,'originPrice']],[3,'text']])
Z([[6],[[7],[3,'element']],[3,'reserveInfo']])
Z([[6],[[6],[[7],[3,'element']],[3,'reserveInfo']],[3,'icon']])
Z([3,'height: 32rpx; width: 32rpx; flex-shrink: 0'])
Z(z[74])
Z([3,'row-1'])
Z([[6],[[6],[[7],[3,'element']],[3,'typeIcon']],[3,'url']])
Z([3,'type-icon'])
Z(z[229])
Z([a,z[54][1],[[2,'*'],[[6],[[6],[[7],[3,'element']],[3,'typeIcon']],[3,'height']],[1,2]],z[10][3],[[2,'*'],[[6],[[6],[[7],[3,'element']],[3,'typeIcon']],[3,'width']],[1,2]],z[10][7]])
Z(z[141])
Z([3,'styled'])
Z(z[21])
Z(z[21])
Z([[6],[[6],[[7],[3,'element']],[3,'title']],[3,'text']])
Z([[6],[[7],[3,'element']],[3,'sales']])
Z([[6],[[7],[3,'element']],[3,'rightIcon']])
Z(z[239])
Z([3,'height: 28rpx; width: 28rpx; flex-shrink: 0'])
Z([[2,'||'],[[6],[[6],[[7],[3,'element']],[3,'promotion']],[3,'text']],[[2,'>'],[[6],[[6],[[7],[3,'element']],[3,'descriptions']],[3,'length']],[1,0]]])
Z([3,'row-2'])
Z([3,'onTapPromotionTag'])
Z([3,'observe-container'])
Z(z[122])
Z(z[69])
Z(z[70])
Z([3,'PromoTag'])
Z([[6],[[7],[3,'element']],[3,'promotion']])
Z(z[250])
Z([3,'tag'])
Z([[6],[[7],[3,'element']],[3,'descriptions']])
Z(z[25])
Z([[7],[3,'tag']])
Z([[6],[[7],[3,'elementShowRule']],[3,'foldTips']])
Z([3,'onLookMoreElementsV6'])
Z([3,'more observe-container'])
Z([[2,'?:'],[[7],[3,'unfolded']],[1,'LookMore'],[1,'']])
Z([1,999])
Z(z[69])
Z(z[70])
Z([3,'More'])
Z([3,'https://p0.meituan.net/travelcube/23696ce855765834c52a644ed01e108b454.png'])
Z([a,[3,' width: 24rpx; height: 24rpx; transform: rotate('],[[2,'?:'],[[7],[3,'unfolded']],[1,'-90'],[1,'0']],[3,'deg); flex-shrink: 0; ']])
Z([3,'search_dz_header84_bottom_text_price_left'])
Z(z[67])
Z([a,z[167][1],z[68][2],z[68][3],z[68][4]])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[171])
Z(z[72])
Z(z[0])
Z(z[74])
Z(z[72])
Z(z[17])
Z(z[72])
Z(z[47])
Z([[2,'||'],[[2,'||'],[[7],[3,'typeSummary']],[[7],[3,'area']]],[[7],[3,'distance']]])
Z([3,'row-type-area-v2'])
Z([3,'left-info'])
Z(z[90])
Z(z[91])
Z(z[65])
Z(z[183])
Z(z[107])
Z(z[25])
Z(z[109])
Z(z[98])
Z(z[94])
Z(z[21])
Z(z[21])
Z(z[98])
Z(z[192])
Z(z[193])
Z(z[194])
Z(z[195])
Z(z[196])
Z(z[21])
Z(z[21])
Z(z[199])
Z(z[200])
Z(z[201])
Z(z[114])
Z(z[115])
Z(z[116])
Z(z[117])
Z(z[115])
Z(z[208])
Z(z[120])
Z(z[121])
Z(z[122])
Z(z[69])
Z(z[70])
Z(z[125])
Z([3,'left-container'])
Z(z[145])
Z(z[217])
Z(z[21])
Z(z[219])
Z(z[250])
Z(z[250])
Z([3,'right right-v2'])
Z([3,'row-1 row-1-v2'])
Z([[6],[[7],[3,'element']],[3,'newTypeIcon']])
Z(z[326])
Z(z[229])
Z([3,'type-icon type-icon-v2'])
Z(z[229])
Z([a,z[54][1],z[232][2],z[10][3],z[232][4],z[10][7]])
Z(z[141])
Z(z[234])
Z(z[21])
Z(z[21])
Z(z[237])
Z(z[238])
Z(z[239])
Z(z[239])
Z(z[241])
Z([[2,'>'],[[6],[[6],[[7],[3,'element']],[3,'descriptions']],[3,'length']],[1,0]])
Z(z[252])
Z(z[253])
Z(z[25])
Z(z[255])
Z([3,'miniprogram_zongV2'])
Z(z[160])
Z(z[266])
Z([3,'hotel-tour-price-tag'])
Z([[2,'&&'],[[7],[3,'price']],[[6],[[7],[3,'price']],[3,'text']]])
Z(z[349])
Z(z[350])
Z([3,'promotion-text'])
Z(z[21])
Z([[6],[[7],[3,'price']],[3,'text']])
Z([[6],[[7],[3,'promotionInfo']],[3,'promotionDesc']])
Z(z[244])
Z([3,'promotion-tag observe-container'])
Z(z[69])
Z(z[70])
Z(z[249])
Z([3,'https://p0.meituan.net/travelcube/e4171c30612356679564e2bea714c0a01554.png'])
Z([3,'width: 20rpx; height: 20rpx; margin-left: 4rpx; flex-shrink: 0'])
Z([3,'miniprogram_hotel'])
Z(z[67])
Z([a,[3,'miniprogram_hotel-container '],z[68][2],z[68][3],z[68][4]])
Z(z[69])
Z(z[70])
Z(z[71])
Z([3,'header-image-container'])
Z(z[3])
Z(z[4])
Z([[2,'||'],[[12],[[6],[[7],[3,'wxsContext']],[3,'formatImageUrl']],[[5],[[5],[[5],[[6],[[7],[3,'newHeaderImage']],[3,'url']]],[1,300]],[1,300]]],[[12],[[6],[[7],[3,'wxsContext']],[3,'getPlaceholderImg']],[[5]]]])
Z(z[6])
Z(z[12])
Z(z[13])
Z(z[14])
Z(z[15])
Z([a,z[16][1],[[2,'*'],[[6],[[6],[[7],[3,'headerImageTag']],[3,'image']],[3,'width']],[1,2]],z[10][5],[[2,'*'],[[6],[[6],[[7],[3,'headerImageTag']],[3,'image']],[3,'height']],[1,2]],[3,'rpx; margin-top: '],[[2,'*'],[[6],[[7],[3,'headerImageTag']],[3,'marginTop']],[1,2]],[3,'rpx; margin-left: '],[[2,'*'],[[6],[[7],[3,'headerImageTag']],[3,'marginLeft']],[1,2]],z[10][7]])
Z([3,'header-bottom'])
Z([[6],[[7],[3,'adInfo']],[3,'impressionUrl']])
Z([3,'header-ad'])
Z([[2,'||'],[[6],[[6],[[7],[3,'adInfo']],[3,'image']],[3,'url']],[[6],[[7],[3,'defaultAdInfoImage']],[3,'url']]])
Z([a,z[10][1],z[10][2],z[10][3],[[2,'||'],[[2,'*'],[[6],[[6],[[7],[3,'adInfo']],[3,'image']],[3,'width']],[1,2]],[[2,'*'],[[6],[[7],[3,'defaultAdInfoImage']],[3,'width']],[1,2]]],z[10][5],[[2,'||'],[[2,'*'],[[6],[[6],[[7],[3,'adInfo']],[3,'image']],[3,'height']],[1,2]],[[2,'*'],[[6],[[7],[3,'defaultAdInfoImage']],[3,'height']],[1,2]]],z[10][7]])
Z([[7],[3,'bottomBannerTag']])
Z([3,'header-bottom-banner-tag'])
Z([3,'widthFix'])
Z([[6],[[6],[[7],[3,'bottomBannerTag']],[3,'image']],[3,'url']])
Z([[7],[3,'bottomHeaderImageTag']])
Z(z[74])
Z([[9],[[10],[[7],[3,'templateItem']]],[[8],'templateItem',[[7],[3,'templateItem']]]])
Z(z[36])
Z([3,'row-score'])
Z(z[51])
Z(z[52])
Z(z[51])
Z([a,z[54][1],z[54][2],z[10][3],z[54][4],z[10][7]])
Z(z[55])
Z([[6],[[7],[3,'reviewScore']],[3,'scoreDesc']])
Z(z[56])
Z(z[98])
Z([3,'evaluate'])
Z(z[21])
Z(z[21])
Z(z[98])
Z(z[59])
Z([3,'sales-tags'])
Z(z[21])
Z(z[21])
Z(z[59])
Z([[2,'||'],[[2,'||'],[[2,'||'],[[2,'>'],[[6],[[7],[3,'locationInfo']],[3,'length']],[1,0]],[[7],[3,'typeSummary']]],[[7],[3,'area']]],[[7],[3,'distance']]])
Z([3,'row-location'])
Z([[2,'==='],[[7],[3,'templateName']],[1,'miniprogram_hotel']])
Z([[7],[3,'locationInfo']])
Z(z[25])
Z([3,'location-tag'])
Z(z[21])
Z(z[21])
Z(z[109])
Z([[2,'==='],[[7],[3,'templateName']],[1,'miniprogram_tour']])
Z(z[90])
Z(z[91])
Z(z[65])
Z(z[203])
Z([[2,'||'],[[2,'>'],[[6],[[7],[3,'descriptions']],[3,'length']],[1,0]],[[2,'&&'],[[2,'!'],[[7],[3,'instantInfo']]],[[2,'!'],[[7],[3,'recommend']]]]])
Z(z[104])
Z(z[107])
Z(z[25])
Z(z[109])
Z([[2,'&&'],[[2,'!'],[[7],[3,'instantInfo']]],[[2,'!'],[[7],[3,'recommend']]]])
Z([[9],[[9],[[10],[[7],[3,'templateItem']]],[[8],'gatherIndex',[[7],[3,'gatherIndex']]]],[[8],'templateIndex',[[7],[3,'templateIndex']]]])
Z(z[349])
Z([[2,'||'],[[7],[3,'instantInfo']],[[7],[3,'recommend']]])
Z([3,'row-bottom-info'])
Z([3,'row-bottom-info-wrapper'])
Z([[7],[3,'instantInfo']])
Z([3,'row-bottom-info-text'])
Z(z[21])
Z(z[21])
Z(z[436])
Z([[7],[3,'recommend']])
Z(z[437])
Z(z[21])
Z(z[21])
Z(z[441])
Z(z[431])
Z(z[349])
Z([3,'miniprogram_tour'])
Z([[9],[[9],[[9],[[10],[[7],[3,'templateItem']]],[[8],'templateItem',[[7],[3,'templateItem']]]],[[8],'gatherIndex',[[7],[3,'gatherIndex']]]],[[8],'templateIndex',[[7],[3,'templateIndex']]]])
Z(z[364])
Z([3,'miniprogram_single_spu'])
Z(z[67])
Z([a,[3,'miniprogram_single_spu-container '],z[68][2],[3,' observe-container']])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[370])
Z(z[3])
Z(z[4])
Z([[2,'||'],[[12],[[6],[[7],[3,'wxsContext']],[3,'formatImageUrl']],[[5],[[5],[[5],[[7],[3,'headerImage']]],[1,420]],[1,420]]],[[12],[[6],[[7],[3,'wxsContext']],[3,'getPlaceholderImg']],[[5]]]])
Z([a,[3,'opacity: '],[[2,'?:'],[[7],[3,'headerImageCover']],[1,'0.5'],[1,'']]])
Z(z[6])
Z([[6],[[7],[3,'headerImageCover']],[3,'text']])
Z([3,'cover-title'])
Z(z[21])
Z(z[463])
Z(z[74])
Z([1,2])
Z(z[22])
Z(z[183])
Z(z[21])
Z([[12],[[6],[[7],[3,'wxsContext']],[3,'concatFeatures']],[[5],[[7],[3,'descriptions']]]])
Z([3,'row-price'])
Z(z[217])
Z(z[21])
Z(z[21])
Z(z[60])
Z([[7],[3,'priceDescriptions']])
Z(z[25])
Z([3,'price-desc'])
Z(z[21])
Z(z[21])
Z(z[109])
Z([[2,'&&'],[[7],[3,'priceTags']],[[6],[[7],[3,'priceTags']],[3,'length']]])
Z([[7],[3,'priceTags']])
Z(z[25])
Z([3,'row-descriptions-item'])
Z(z[109])
Z([3,'miniprogram_double_spu'])
Z(z[67])
Z([a,[3,'miniprogram_double_spu-container '],z[68][2],z[453][3]])
Z(z[69])
Z(z[70])
Z(z[71])
Z(z[370])
Z(z[3])
Z(z[4])
Z([[2,'||'],[[12],[[6],[[7],[3,'wxsContext']],[3,'formatImageUrl']],[[5],[[5],[[5],[[7],[3,'headerImage']]],[1,520]],[1,520]]],[[12],[[6],[[7],[3,'wxsContext']],[3,'getPlaceholderImg']],[[5]]]])
Z(z[6])
Z([[2,'>'],[[6],[[7],[3,'headerImageTags']],[3,'length']],[1,0]])
Z([[7],[3,'headerImageTags']])
Z(z[25])
Z(z[86])
Z([3,'header-image-tag-text'])
Z(z[21])
Z(z[86])
Z(z[203])
Z(z[468])
Z(z[22])
Z(z[183])
Z(z[107])
Z(z[25])
Z([3,'description'])
Z([[2,'>'],[[7],[3,'index']],[1,0]])
Z([3,'divider'])
Z([[12],[[6],[[7],[3,'wxsContext']],[3,'getDividerUrl']],[[5]]])
Z(z[21])
Z(z[109])
Z([3,'row-bottom'])
Z(z[60])
Z([3,'row-bottom-price'])
Z(z[21])
Z(z[21])
Z(z[60])
Z([[2,'||'],[[6],[[7],[3,'priceTag']],[3,'text']],[[6],[[7],[3,'priceTag']],[3,'subTags']]])
Z([[7],[3,'priceTag']])
Z(z[478])
Z(z[25])
Z([3,'row-bottom-priceDescriptions'])
Z(z[21])
Z(z[109])
Z([3,'bhy_funcD'])
Z([3,'bhy_funcR'])
Z([3,'onSwitchSearch'])
Z([a,[3,'bhy_funcR-container '],z[68][2],z[453][3]])
Z(z[69])
Z([[2,'?:'],[[2,'==='],[[7],[3,'noInteractive']],[1,undefined]],[1,false],[[2,'!'],[[7],[3,'noInteractive']]]])
Z(z[70])
Z([3,'Tip'])
Z([a,z[2][1],[[2,'*'],[[7],[3,'templateHeight']],[1,2]],[3,'rpx; background-color: '],[[7],[3,'backgroundColor']]])
Z(z[21])
Z(z[21])
Z(z[22])
Z([[2,'?:'],[[2,'==='],[[7],[3,'noShowArrow']],[1,undefined]],[1,false],[[2,'!'],[[7],[3,'noShowArrow']]]])
Z([3,'arrow-icon'])
Z([3,'https://p0.meituan.net/travelcube/6fd792fcc2a4292315eeaa03e9c7228a485.png'])
Z([3,'bhy_funcL'])
Z([3,'onCheckMore'])
Z([a,[3,'bhy_funcL-container '],z[68][2],z[453][3]])
Z(z[69])
Z(z[70])
Z([3,'btn-arrow'])
Z([[7],[3,'rearImage']])
Z([3,'bhy_funcM'])
Z([a,[3,'bhy_funcM-container '],z[68][2],z[453][3]])
Z(z[69])
Z(z[70])
Z([3,'NoResultV6'])
Z([a,z[54][1],[[2,'*'],[[6],[[7],[3,'style']],[3,'containerHeight']],[1,2]],z[540][3],[[6],[[7],[3,'style']],[3,'backgroundColor']],[3,'; padding-top: '],[[2,'*'],[[6],[[7],[3,'style']],[3,'topHeight']],[1,2]],[3,'rpx; padding-bottom: '],[[2,'*'],[[6],[[7],[3,'style']],[3,'bottomHeight']],[1,2]],[3,'rpx; background-image: linear-gradient( to bottom, '],[[6],[[7],[3,'style']],[3,'backgroundColorStart']],[3,', '],[[6],[[7],[3,'style']],[3,'backgroundColorEnd']],[3,' ); ']])
Z(z[3])
Z([[7],[3,'headerImage']])
Z([a,z[2][1],[[2,'*'],[[6],[[7],[3,'style']],[3,'imageHeight']],[1,2]],z[10][3],[[2,'*'],[[6],[[7],[3,'style']],[3,'imageWidth']],[1,2]],z[2][3]])
Z([[7],[3,'notes']])
Z(z[25])
Z([3,'note'])
Z(z[21])
Z(z[21])
Z([a,[3,'padding-top: '],[[6],[[7],[3,'style']],[3,'verticalSpace']],z[2][3]])
Z(z[109])
Z([3,'noWaimaiAddress'])
Z([a,[3,'no_waimai_address-container '],z[68][2],z[453][3]])
Z(z[69])
Z(z[70])
Z(z[558])
Z([3,'bkg-image'])
Z([[7],[3,'backgroundImage']])
Z(z[6])
Z([3,'info'])
Z(z[21])
Z(z[21])
Z(z[22])
Z([[7],[3,'buttonName']])
})(__WXML_GLOBAL__.ops_cached.$gwx80_4);return __WXML_GLOBAL__.ops_cached.$gwx80_4
}
function gz$gwx80_5(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_5)return __WXML_GLOBAL__.ops_cached.$gwx80_5
__WXML_GLOBAL__.ops_cached.$gwx80_5=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-result-moive-info'])
Z([3,'search-result-moive-info-area'])
Z([3,'searchResultMoiveInfo'])
Z([3,'bg-img'])
Z([1,true])
Z([[6],[[7],[3,'cardExtension']],[3,'fmtBackGroundImg']])
Z(z[0])
Z([3,'moivecard-pic'])
Z(z[4])
Z([[6],[[7],[3,'cardExtension']],[3,'fmtImg']])
Z([3,'moivecard-info'])
Z([3,'moivecard-se-info'])
Z([[6],[[7],[3,'cardExtension']],[3,'score']])
Z([[6],[[7],[3,'cardExtension']],[3,'snum']])
Z([[6],[[7],[3,'cardExtension']],[3,'desc']])
Z([[2,'&&'],[[6],[[7],[3,'cardExtension']],[3,'snum']],[[6],[[7],[3,'cardExtension']],[3,'desc']]])
Z([[6],[[7],[3,'cardExtension']],[3,'catetag']])
Z([3,'moivecard-fo-info'])
Z([[6],[[7],[3,'cardExtension']],[3,'resource']])
Z([[6],[[7],[3,'cardExtension']],[3,'duringtime']])
Z([[2,'&&'],[[6],[[7],[3,'cardExtension']],[3,'resource']],[[6],[[7],[3,'cardExtension']],[3,'duringtime']]])
Z([[6],[[7],[3,'cardExtension']],[3,'releasetime']])
Z([3,'search-result-moive-info-list'])
Z([3,'moive-list-wrapper'])
Z([3,'searchResultMoiveInfoList'])
Z([3,'true'])
Z([[6],[[7],[3,'cardExtension']],[3,'movieInfos']])
Z([[6],[[7],[3,'item']],[3,'movieid']])
Z([3,'single-moive-img-wrapper'])
Z([a,[3,'/movie/pages/cinema/movie?movieId\x3d'],z[27]])
Z([3,'single-moive-img'])
Z(z[4])
Z([[6],[[7],[3,'item']],[3,'fmtImg']])
Z([[6],[[7],[3,'item']],[3,'isPresale']])
Z([3,'more-offer'])
Z([[7],[3,'recommendResult']])
Z([3,'index'])
Z([[9],[[9],[[10],[[7],[3,'item']]],[[8],'onToggleDealTapForMoreOffer',[[7],[3,'onToggleDealTapForMoreOffer']]]],[[8],'_index',[[7],[3,'index']]]])
Z([3,'food-tpl'])
Z(z[38])
Z([[7],[3,'_index']])
Z([3,'foodTemp'])
Z([3,'Item'])
Z([3,'food-card tpl-card'])
Z([3,'onCardTap'])
Z([3,'food-card-top'])
Z(z[40])
Z([[7],[3,'itemTemp']])
Z([3,'food-img-wrapper'])
Z([3,'food-img'])
Z(z[4])
Z([[7],[3,'fmtImageUrl']])
Z([[7],[3,'hasAds']])
Z([3,'food-info-area'])
Z([3,'food-se-info'])
Z([[8],'scoreArr',[[7],[3,'scoreArr']]])
Z([3,'score-tpl-jianbian'])
Z([[7],[3,'avgscore']])
Z([[2,'&&'],[[7],[3,'avgprice']],[[2,'>'],[[7],[3,'avgprice']],[1,0]]])
Z([3,'food-th-info'])
Z([[7],[3,'areaname']])
Z([[7],[3,'backCateName']])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isDifferentCity']]],[[7],[3,'distance']]])
Z([3,'food-deal-wrapper'])
Z([[2,'&&'],[[7],[3,'pay']],[[7],[3,'isFood']]])
Z([3,'onBuyTap'])
Z([3,'food-pay-area'])
Z([[7],[3,'id']])
Z([3,'right-arrow'])
Z([3,'https://p0.meituan.net/travelcube/cf4e056ea228a7fe014daeac43f9915e711.png'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'deals']],[[6],[[7],[3,'deals']],[3,'length']]],[[6],[[7],[3,'deals']],[1,0]]],[[6],[[6],[[7],[3,'deals']],[1,0]],[3,'title']]])
Z([[7],[3,'deals']])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'&&'],[[2,'<'],[[7],[3,'index']],[[2,'?:'],[[7],[3,'showMoreDeal']],[[6],[[7],[3,'deals']],[3,'length']],[1,2]]],[[6],[[7],[3,'item']],[3,'title']]])
Z([3,'onDealTap'])
Z([3,'food-deal-content'])
Z([[7],[3,'index']])
Z(z[40])
Z(z[41])
Z([3,'food-deal-content-left-new'])
Z([[6],[[7],[3,'item']],[3,'price']])
Z(z[80])
Z([[2,'&&'],[[7],[3,'deals']],[[2,'>'],[[6],[[7],[3,'deals']],[3,'length']],[1,2]]])
Z([3,'onToggleDealTap'])
Z([3,'deal-op-area'])
Z(z[67])
Z([[7],[3,'showMoreDeal']])
Z([3,'pack-up'])
Z([3,'https://p1.meituan.net/travelcube/cbcada5c07f0b766aa8c5f22079f2d1a934.png'])
Z([3,'unfold'])
Z([3,'https://p0.meituan.net/travelcube/36aadd1d6a23aeb5a82374010a52088b564.png'])
Z([3,'deep-suggest'])
Z([[7],[3,'deepSuggestList']])
Z(z[36])
Z([[8],'item',[[12],[[6],[[7],[3,'wxsContext']],[3,'formatDeepSuggestItem']],[[5],[[7],[3,'item']]]]])
Z([3,'label'])
Z([3,'p-tpl'])
Z(z[40])
Z(z[47])
Z(z[42])
Z(z[44])
Z([3,'food-card-top food-card-top-p'])
Z(z[40])
Z(z[47])
Z([3,'food-img-wrapper food-img-wrapper-p'])
Z(z[49])
Z(z[4])
Z([3,'aspectFill'])
Z(z[51])
Z([[7],[3,'imageTagIcon']])
Z([3,'img-tag'])
Z(z[4])
Z([3,'heightFix'])
Z(z[109])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[56])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'reviewScore']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoA']])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoB']],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoD']]])
Z(z[59])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'lowestDeliveryPrice']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'deliveryPrice']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'deliveryOriginPrice']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoC']])
Z([3,'icon-img'])
Z(z[112])
Z(z[126])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'descriptions']],[[6],[[6],[[7],[3,'item']],[3,'descriptions']],[3,'length']]])
Z([3,'dIndex'])
Z([3,'descriptionsItem'])
Z([[6],[[7],[3,'item']],[3,'descriptions']])
Z(z[36])
Z([[2,'&&'],[[6],[[7],[3,'descriptionsItem']],[3,'text']],[[2,'!=='],[[6],[[7],[3,'descriptionsItem']],[3,'text']],[1,' ']]])
Z([[2,'&&'],[[6],[[7],[3,'item']],[3,'subAbstracts']],[[6],[[6],[[7],[3,'item']],[3,'subAbstracts']],[3,'length']]])
Z([3,'sub-abstracts'])
Z(z[131])
Z([3,'subAbsItem'])
Z([[6],[[7],[3,'item']],[3,'subAbstracts']])
Z(z[36])
Z([[7],[3,'dIndex']])
Z(z[40])
Z(z[47])
Z([3,'Element'])
Z(z[44])
Z([3,'sub-abstracts-item'])
Z(z[142])
Z(z[40])
Z(z[47])
Z(z[4])
Z([[6],[[7],[3,'subAbsItem']],[3,'imageUrl']])
Z([1,2])
Z([[6],[[7],[3,'subAbsItem']],[3,'message']])
Z([[2,'&&'],[[6],[[7],[3,'subAbsItem']],[3,'imageTag']],[[6],[[6],[[7],[3,'subAbsItem']],[3,'imageTag']],[3,'text']]])
Z(z[131])
Z(z[139])
Z(z[140])
Z(z[36])
Z(z[44])
Z([3,'sub-abs-price-box'])
Z(z[142])
Z(z[40])
Z(z[47])
Z([[6],[[7],[3,'subAbsItem']],[3,'originPrice']])
Z([3,'j-tpl'])
Z(z[40])
Z(z[47])
Z(z[42])
Z(z[43])
Z(z[44])
Z([3,'food-card-top food-card-top-j'])
Z(z[40])
Z(z[47])
Z([3,'food-img-wrapper food-img-wrapper-j'])
Z(z[49])
Z(z[4])
Z(z[51])
Z(z[114])
Z([[6],[[7],[3,'item']],[3,'poiClosed']])
Z([[6],[[7],[3,'item']],[3,'hasCover']])
Z([a,[3,'food-info-area food-info-area-j '],[[2,'?:'],[[6],[[7],[3,'item']],[3,'poiClosed']],[1,'poi-closed-bg'],[1,'']]])
Z([3,'food-se-info food-se-info-j'])
Z(z[55])
Z(z[56])
Z(z[119])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'price']])
Z([3,'food-th-info food-th-info-j'])
Z(z[126])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'subtitle']])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoB']])
Z(z[130])
Z(z[131])
Z(z[132])
Z(z[133])
Z(z[36])
Z(z[135])
Z([[6],[[7],[3,'item']],[3,'openInfo']])
Z([[2,'&&'],[[7],[3,'abstracts']],[[6],[[7],[3,'abstracts']],[3,'length']]])
Z([3,'abstractsItem'])
Z([[7],[3,'abstracts']])
Z([[6],[[7],[3,'abstractsItem']],[3,'dealId']])
Z(z[76])
Z(z[40])
Z(z[145])
Z([[2,'&&'],[[2,'<'],[[7],[3,'index']],[[2,'?:'],[[7],[3,'showMoreDeal']],[[6],[[7],[3,'abstracts']],[3,'length']],[[7],[3,'abstractsDefaultShowSize']]]],[[6],[[7],[3,'item']],[3,'title']]])
Z(z[74])
Z(z[75])
Z(z[76])
Z(z[40])
Z(z[47])
Z([[2,'=='],[[6],[[7],[3,'abstractsItem']],[3,'type']],[1,'pay']])
Z(z[66])
Z([3,'pay-icon'])
Z([[6],[[7],[3,'abstractsItem']],[3,'icon']])
Z([1,35])
Z([3,'byte'])
Z([[6],[[7],[3,'abstractsItem']],[3,'message']])
Z([3,'right-arrow right-arrow-j'])
Z(z[69])
Z([[2,'=='],[[6],[[7],[3,'abstractsItem']],[3,'type']],[1,'group']])
Z([[6],[[7],[3,'abstractsItem']],[3,'priceRight']])
Z(z[221])
Z(z[218])
Z([[2,'&&'],[[7],[3,'abstracts']],[[2,'>'],[[6],[[7],[3,'abstracts']],[3,'length']],[[7],[3,'abstractsDefaultShowSize']]]])
Z(z[83])
Z(z[84])
Z([[6],[[6],[[7],[3,'item']],[3,'business']],[3,'id']])
Z(z[86])
Z(z[87])
Z(z[88])
Z(z[89])
Z(z[90])
Z([3,'l-tpl'])
Z(z[40])
Z(z[47])
Z(z[42])
Z(z[44])
Z(z[45])
Z(z[40])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[4])
Z(z[51])
Z([[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[119])
Z(z[120])
Z(z[191])
Z([3,'s-tpl'])
Z(z[40])
Z(z[47])
Z(z[42])
Z(z[44])
Z([3,'hotel-card tpl-card'])
Z(z[40])
Z(z[40])
Z(z[47])
Z([3,'hotel-img-wrapper hotel-img-bg'])
Z([a,[3,'background-image: url('],z[51],[3,')']])
Z(z[246])
Z(z[180])
Z(z[181])
Z([a,[3,'hotel-info-area hotel-info-area-s '],z[182][2]])
Z(z[190])
Z([3,'hotel-se-info'])
Z(z[119])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoD']])
Z(z[120])
Z([[2,'||'],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoE']],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'price']]])
Z([3,'hotel-th-info'])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoE']])
Z([[2,'&&'],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'price']],[[2,'>'],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'price']],[1,0]]])
Z(z[130])
Z(z[131])
Z(z[132])
Z(z[133])
Z(z[36])
Z(z[135])
Z([[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoF']])
Z([3,'dynamic-tpl'])
Z(z[40])
Z(z[47])
Z(z[42])
Z([3,'getWaiMaiResult'])
Z(z[45])
Z([[6],[[6],[[7],[3,'item']],[3,'business']],[3,'adsClickUrl']])
Z([[2,'&&'],[[7],[3,'cate']],[[6],[[7],[3,'cate']],[1,0]]])
Z(z[246])
Z(z[228])
Z(z[40])
Z([[2,'?:'],[[2,'&&'],[[7],[3,'cardExtension']],[[2,'=='],[[6],[[7],[3,'cardExtension']],[3,'templateid']],[1,2]]],[[6],[[7],[3,'cardExtension']],[3,'movieid']],[1,'']])
Z([[6],[[6],[[7],[3,'item']],[3,'business']],[3,'showType']])
Z(z[48])
Z(z[49])
Z(z[4])
Z(z[51])
Z(z[246])
Z(z[191])
Z([3,'a-tpl'])
Z(z[40])
Z(z[47])
Z(z[42])
Z(z[44])
Z([3,'food-card-top food-card-top-a'])
Z(z[40])
Z(z[47])
Z([3,'food-img-wrapper food-img-wrapper-a'])
Z(z[49])
Z(z[4])
Z(z[51])
Z(z[246])
Z(z[180])
Z(z[181])
Z([a,[3,'food-info-area food-info-area-a '],z[182][2]])
Z([[2,'||'],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'reviewScore']],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[[7],[3,'itemTemp']]],[3,'refInfoA']]])
Z([3,'food-se-info food-se-info-a'])
Z(z[55])
Z(z[56])
Z(z[119])
Z(z[120])
Z([3,'food-th-info food-th-info-a'])
Z(z[190])
Z(z[191])
Z(z[198])
Z(z[130])
Z(z[131])
Z(z[132])
Z(z[133])
Z(z[36])
Z(z[135])
Z(z[199])
Z(z[200])
Z(z[201])
Z(z[36])
Z([3,'abstracts-img'])
Z([3,'32'])
Z([[6],[[7],[3,'abstractsItem']],[3,'iconUrl']])
Z(z[341])
Z([3,'b-tpl'])
Z(z[40])
Z(z[47])
Z(z[42])
Z(z[44])
Z(z[45])
Z(z[40])
Z(z[47])
Z(z[48])
Z(z[49])
Z(z[4])
Z(z[51])
Z(z[246])
Z(z[53])
Z(z[54])
Z(z[55])
Z(z[56])
Z(z[119])
Z(z[187])
Z(z[120])
Z(z[191])
Z([3,'waimai-card'])
Z(z[47])
Z([3,'WaimaiCard'])
Z([3,'headImg'])
Z([3,'134'])
Z(z[107])
Z([[7],[3,'fmtImg']])
Z(z[369])
})(__WXML_GLOBAL__.ops_cached.$gwx80_5);return __WXML_GLOBAL__.ops_cached.$gwx80_5
}
__WXML_GLOBAL__.ops_set.$gwx80=z;
__WXML_GLOBAL__.ops_init.$gwx80=true;
var nv_require=function(){var nnm={"p_./search/wxs/index.wxs":np_0,};var nom={};return function(n){if(n[0]==='p'&&n[1]==='_'&&f_[n.slice(2)])return f_[n.slice(2)];return function(){if(!nnm[n]) return undefined;try{if(!nom[n])nom[n]=nnm[n]();return nom[n];}catch(e){e.message=e.message.replace(/nv_/g,'');var tmp = e.stack.substring(0,e.stack.lastIndexOf(n));e.stack = tmp.substring(0,tmp.lastIndexOf('\n'));e.stack = e.stack.replace(/\snv_/g,' ');e.stack = $gstack(e.stack);e.stack += '\n    at ' + n.substring(2);console.error(e);}
}}}()
f_['./search/components/component-search-result-v6/search-result-v6.wxml']={};
f_['./search/components/component-search-result-v6/search-result-v6.wxml']['wxsContext'] =f_['./search/wxs/index.wxs'] || nv_require("p_./search/wxs/index.wxs");
f_['./search/components/component-search-result-v6/search-result-v6.wxml']['wxsContext']();

f_['./search/components/component-tag-v6/tag-v6.wxml']={};
f_['./search/components/component-tag-v6/tag-v6.wxml']['wxsContext'] =f_['./search/wxs/index.wxs'] || nv_require("p_./search/wxs/index.wxs");
f_['./search/components/component-tag-v6/tag-v6.wxml']['wxsContext']();

f_['./search/tpls/search-result/search-result-v6.wxml']={};
f_['./search/tpls/search-result/search-result-v6.wxml']['wxsContext'] =f_['./search/wxs/index.wxs'] || nv_require("p_./search/wxs/index.wxs");
f_['./search/tpls/search-result/search-result-v6.wxml']['wxsContext']();

f_['./search/tpls/search-result/search-result.wxml']={};
f_['./search/tpls/search-result/search-result.wxml']['wxsContext'] =f_['./search/wxs/index.wxs'] || nv_require("p_./search/wxs/index.wxs");
f_['./search/tpls/search-result/search-result.wxml']['wxsContext']();

f_['./search/wxs/index.wxs'] = nv_require("p_./search/wxs/index.wxs");
function np_0(){var nv_module={nv_exports:{}};function nv_accSub(nv_arg1,nv_arg2){var nv_r1;var nv_r2;var nv_m;var nv_n;nv_r1 = (nv_JSON.nv_stringify(nv_arg1).nv_split('.')[(1)] || '').nv_length;nv_r2 = (nv_JSON.nv_stringify(nv_arg2).nv_split('.')[(1)] || '').nv_length;nv_n = Math.nv_max(nv_r1,nv_r2);nv_m = Math.nv_pow(10,nv_n);return(Number)(((nv_arg1 * nv_m - nv_arg2 * nv_m) / nv_m).nv_toFixed(nv_n))};function nv_getScoreArr(nv_val){var nv_arr = [0,0,0,0,0];for(var nv_i = 0;nv_i < 5;nv_i++){var nv_limit = nv_accSub(nv_val || 0,nv_i);if (nv_limit >= 0.8){nv_arr[((nt_2=(nv_i),null==nt_2?undefined:'number'=== typeof nt_2?nt_2:"nv_"+nt_2))] = 1} else if (nv_limit <= 0.2){nv_arr[((nt_3=(nv_i),null==nt_3?undefined:'number'=== typeof nt_3?nt_3:"nv_"+nt_3))] = 0} else {nv_arr[((nt_4=(nv_i),null==nt_4?undefined:'number'=== typeof nt_4?nt_4:"nv_"+nt_4))] = 2;break}};return(nv_arr)};function nv_getFilterElements(nv_elements,nv_types){return((nv_elements || []).nv_filter((function (nv_item){return(nv_types.nv_indexOf(nv_item.nv_type) > -1 || nv_isExposableElement(nv_item))})))};function nv_isExposableElement(nv_element){var nv_dzSpuTypes = ['1081','850'];if (nv_element && nv_element.nv_type === 'dzspu'){var nv_iUrlObj = nv_parseQueryString(nv_element && nv_decodeURIComponent(nv_element.nv_jumperUrl));return(nv_dzSpuTypes.nv_indexOf(nv_iUrlObj.nv_sputypeofurl) !== -1)}};function nv_parseQueryString(nv_query){var nv_args = ({});if (!nv_query || typeof nv_query !== 'string')return(({}));;var nv_items = nv_query.nv_split('?');var nv_element = null;var nv_name = null;var nv_value = null;for(var nv_i = 1;nv_i < nv_items.nv_length;nv_i++){var nv_elements = nv_items[((nt_5=(nv_i),null==nt_5?undefined:'number'=== typeof nt_5?nt_5:"nv_"+nt_5))].nv_split('\x26');for(var nv_j = 0;nv_j < nv_elements.nv_length;nv_j++){nv_element = nv_elements[((nt_6=(nv_j),null==nt_6?undefined:'number'=== typeof nt_6?nt_6:"nv_"+nt_6))].nv_split('\x3d');if (nv_element[(0)]){nv_name = nv_element[(0)];nv_value = nv_element[(1)] !== undefined ? nv_element[(1)]:'';nv_args[((nt_11=(nv_name),null==nt_11?undefined:'number'=== typeof nt_11?nt_11:"nv_"+nt_11))] = nv_value}}};return(nv_args)};function nv_formatImageUrl(nv_url,nv_width,nv_height){var nv_regexp = nv_getRegExp('mss.sankuai.com');var nv_suffix = '50Q.webp';if (nv_width & nv_height){nv_suffix = nv_width + 'w_' + nv_height + 'h_' + '1e_1c_' + nv_suffix} else if (nv_width){nv_suffix = nv_width + 'w_' + nv_suffix};var nv_offset = nv_url.nv_indexOf('@');if (nv_offset > 0){nv_suffix = '|' + nv_suffix} else if (nv_regexp.nv_test(nv_url)){nv_suffix = ''} else {nv_suffix = '@' + nv_suffix};return(nv_url.nv_replace('/w.h/','/').nv_replace('http:','https:') + nv_suffix)};function nv_formatColor(nv_color){if (!nv_color){return(nv_color)};if (nv_color.nv_length === 9){var nv_opacity = nv_color.nv_substring(1,3);var nv_trueColor = nv_color.nv_substring(3);return('#' + nv_trueColor + nv_opacity)};return(nv_color)};function nv_formatDeepSuggestItem(nv_item){var nv_newItem = ({nv_query:(nv_item && nv_item.nv_keyword && nv_item.nv_keyword.nv_text) || '',});return(nv_newItem)};function nv_getAdidx(nv_strategyTrace,nv_trace){if (nv_strategyTrace && nv_strategyTrace.nv_offset !== undefined && nv_trace && nv_trace.nv_item_index !== undefined){var nv_offset = nv_parseInt(nv_strategyTrace.nv_offset);var nv_itemIndex = nv_parseInt(nv_trace.nv_item_index);var nv_diff = 1;return(nv_offset + nv_itemIndex + nv_diff)} else {return(0)}};function nv_getByteLength(nv_str){if (!nv_str)return(0);;var nv_iLength = 0;for(var nv_i = 0;nv_i < nv_str.nv_length;nv_i++){var nv_code = nv_str.nv_charCodeAt(nv_i);if (nv_code > 255){nv_iLength += 2} else if (nv_code > 63 && nv_code < 91){nv_iLength += 1.5} else {nv_iLength += 1}};return(nv_iLength)};function nv_truncateText(nv_str,nv_maxLen){var nv_len = nv_getByteLength(nv_str);var nv_res = '';var nv_l = 0;if (nv_len <= nv_maxLen){return(nv_str)};for(var nv_i = 0;nv_i < nv_str.nv_length;nv_i++){if (nv_l >= nv_maxLen){return(nv_res + '...')};nv_l += nv_getByteLength(nv_str[((nt_12=(nv_i),null==nt_12?undefined:'number'=== typeof nt_12?nt_12:"nv_"+nt_12))]);nv_res += nv_str[((nt_13=(nv_i),null==nt_13?undefined:'number'=== typeof nt_13?nt_13:"nv_"+nt_13))]};return(nv_str)};function nv_concatFeatures(nv_featureTags){return((nv_featureTags || []).nv_join('\x3cimg src\x3d\x22' + nv_getDividerUrl() + '\x22 width\x3d\x221px\x22  margin\x3d\x220 6px 1px 6px\x22 vertical-align\x3d\x22middle\x22 \x3e\x3c/img\x3e'))};function nv_getDividerUrl(){return('data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAAKCAYAAAB10jRKAAAAAXNSR0IArs4c6QAAABBJREFUGFdjOHv2bD0DKQQA2X4c/Wgj5ooAAAAASUVORK5CYII\x3d')};function nv_splitText(nv_str,nv_maxLen){var nv_len = nv_getByteLength(nv_str);var nv_res1 = '';var nv_res2 = '';var nv_l = 0;if (nv_len <= nv_maxLen){return([nv_str,''])};for(var nv_i = 0;nv_i < nv_str.nv_length;nv_i++){nv_l += nv_getByteLength(nv_str[((nt_14=(nv_i),null==nt_14?undefined:'number'=== typeof nt_14?nt_14:"nv_"+nt_14))]);if (nv_l > nv_maxLen){nv_res2 += nv_str[((nt_15=(nv_i),null==nt_15?undefined:'number'=== typeof nt_15?nt_15:"nv_"+nt_15))]} else {nv_res1 += nv_str[((nt_16=(nv_i),null==nt_16?undefined:'number'=== typeof nt_16?nt_16:"nv_"+nt_16))]}};return([nv_res1,nv_res2])};function nv_splitTitle(nv_item){var nv_tagNum = (nv_item.nv_businessTypes && nv_item.nv_businessTypes.nv_length) || 0;var nv_rpx = 522;var nv_maxLen = 34;if (nv_tagNum > 0){for(var nv_i = 0;nv_i < nv_tagNum;nv_i++){if (nv_item.nv_businessTypes[((nt_17=(nv_i),null==nt_17?undefined:'number'=== typeof nt_17?nt_17:"nv_"+nt_17))].nv_url){nv_rpx -= (nv_item.nv_businessTypes[((nt_18=(nv_i),null==nt_18?undefined:'number'=== typeof nt_18?nt_18:"nv_"+nt_18))].nv_width || 28) * 2}};nv_maxLen = Math.nv_floor((nv_rpx / 30) * 2)};return(nv_splitText((nv_item.nv_title && nv_item.nv_title.nv_text) || '',nv_maxLen))};function nv_getPlaceholderImg(){return('https://s3plus.meituan.net/mt-wxapp-search/assets/images/meituan.png')};function nv_formatTag(nv_tag){return(('background-color:' + (nv_formatColor(nv_tag.nv_backgroundColor) || '') + '; border-color:' + (nv_formatColor(nv_tag.nv_borderColor) || ';border: 0') + '; color:' + (nv_formatColor(nv_tag.nv_fontColor) || 'rgba(0,0,0,0.50)') + ';'))};nv_module.nv_exports = ({nv_accSub:nv_accSub,nv_getScoreArr:nv_getScoreArr,nv_getFilterElements:nv_getFilterElements,nv_formatImageUrl:nv_formatImageUrl,nv_formatColor:nv_formatColor,nv_formatDeepSuggestItem:nv_formatDeepSuggestItem,nv_getAdidx:nv_getAdidx,nv_getDividerUrl:nv_getDividerUrl,nv_truncateText:nv_truncateText,nv_concatFeatures:nv_concatFeatures,nv_splitTitle:nv_splitTitle,nv_getPlaceholderImg:nv_getPlaceholderImg,nv_formatTag:nv_formatTag,});return nv_module.nv_exports;}

var x=['./search/tpls/icon/icon.wxml','./search/tpls/label/label.wxml','./search/tpls/search-result/common.wxml','./search/tpls/search-result/search-result-v6.wxml','./search/tpls/search-result/search-result.wxml','../icon/icon.wxml','../label/label.wxml'];d_[x[0]]={}
d_[x[0]]["score-tpl-jianbian"]=function(e,s,r,gg){
var z=gz$gwx80_1()
var b=x[0]+':score-tpl-jianbian'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/icon/icon.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
if(_oz(z,4,cF,fE,gg)){cI.wxVkey=1
var cT=_mz(z,'image',['class',5,'src',1],[],cF,fE,gg)
_(cI,cT)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,7,cF,fE,gg)){oJ.wxVkey=1
var hU=_mz(z,'image',['class',8,'src',1],[],cF,fE,gg)
_(oJ,hU)
}
var lK=_v()
_(hG,lK)
if(_oz(z,10,cF,fE,gg)){lK.wxVkey=1
var oV=_mz(z,'image',['class',11,'src',1],[],cF,fE,gg)
_(lK,oV)
}
var aL=_v()
_(hG,aL)
if(_oz(z,13,cF,fE,gg)){aL.wxVkey=1
var cW=_mz(z,'image',['class',14,'src',1],[],cF,fE,gg)
_(aL,cW)
}
var tM=_v()
_(hG,tM)
if(_oz(z,16,cF,fE,gg)){tM.wxVkey=1
var oX=_mz(z,'image',['class',17,'src',1],[],cF,fE,gg)
_(tM,oX)
}
var eN=_v()
_(hG,eN)
if(_oz(z,19,cF,fE,gg)){eN.wxVkey=1
var lY=_mz(z,'image',['class',20,'src',1],[],cF,fE,gg)
_(eN,lY)
}
var bO=_v()
_(hG,bO)
if(_oz(z,22,cF,fE,gg)){bO.wxVkey=1
var aZ=_mz(z,'image',['class',23,'src',1],[],cF,fE,gg)
_(bO,aZ)
}
var oP=_v()
_(hG,oP)
if(_oz(z,25,cF,fE,gg)){oP.wxVkey=1
var t1=_mz(z,'image',['class',26,'src',1],[],cF,fE,gg)
_(oP,t1)
}
var xQ=_v()
_(hG,xQ)
if(_oz(z,28,cF,fE,gg)){xQ.wxVkey=1
var e2=_mz(z,'image',['class',29,'src',1],[],cF,fE,gg)
_(xQ,e2)
}
var oR=_v()
_(hG,oR)
if(_oz(z,31,cF,fE,gg)){oR.wxVkey=1
var b3=_mz(z,'image',['class',32,'src',1],[],cF,fE,gg)
_(oR,b3)
}
var fS=_v()
_(hG,fS)
if(_oz(z,34,cF,fE,gg)){fS.wxVkey=1
var o4=_mz(z,'image',['class',35,'src',1],[],cF,fE,gg)
_(fS,o4)
}
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
oJ.wxXCkey=3
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
bO.wxXCkey=3
oP.wxXCkey=1
oP.wxXCkey=3
xQ.wxXCkey=1
xQ.wxXCkey=3
oR.wxXCkey=1
oR.wxXCkey=3
fS.wxXCkey=1
fS.wxXCkey=3
return hG
}
xC.wxXCkey=4
_2z(z,2,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx80_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
d_[x[1]]={}
d_[x[1]]["label"]=function(e,s,r,gg){
var z=gz$gwx80_2()
var b=x[1]+':label'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/label/label.wxml"],"",1)
if(p_[b]){_wl(b,x[1]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_mz(z,'view',['bindtap',2,'class',1,'data-item',2,'reportSubmit',3],[],e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,6,e,s,gg)){oD.wxVkey=1
var fE=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(oD,fE)
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m1=function(e,s,r,gg){
var z=gz$gwx80_2()
return r
}
e_[x[1]]={f:m1,j:[],i:[],ti:[],ic:[]}
d_[x[2]]={}
d_[x[2]]["noresult-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_3()
var b=x[2]+':noresult-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/common.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
var oB=_n('observer')
_rz(z,oB,'type',1,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',3,e,s,gg)
var hG=_mz(z,'image',['class',4,'src',1],[],e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,6,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,7,e,s,gg)){oD.wxVkey=1
var oH=_v()
_(oD,oH)
var cI=_oz(z,9,e,s,gg)
var oJ=_gd(x[2],cI,e_,d_)
if(oJ){
var lK=_1z(z,8,e,s,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[2],1,635)
}
else{oD.wxVkey=2
var aL=_mz(z,'image',['class',10,'mode',1,'src',2],[],e,s,gg)
_(oD,aL)
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[2]]["loading"]=function(e,s,r,gg){
var z=gz$gwx80_3()
var b=x[2]+':loading'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/common.wxml"],"",1)
if(p_[b]){_wl(b,x[2]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m2=function(e,s,r,gg){
var z=gz$gwx80_3()
return r
}
e_[x[2]]={f:m2,j:[],i:[],ti:[],ic:[]}
d_[x[3]]={}
d_[x[3]]["common-header-image"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':common-header-image'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'style',1],[],e,s,gg)
var cF=_mz(z,'image',['class',3,'mode',1,'src',2,'webp',3],[],e,s,gg)
_(oB,cF)
var xC=_v()
_(oB,xC)
if(_oz(z,7,e,s,gg)){xC.wxVkey=1
var hG=_mz(z,'image',['class',8,'src',1,'style',2],[],e,s,gg)
_(xC,hG)
}
var oD=_v()
_(oB,oD)
if(_oz(z,11,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(oB,fE)
if(_oz(z,12,e,s,gg)){fE.wxVkey=1
var oH=_mz(z,'image',['class',13,'mode',1,'src',2,'style',3],[],e,s,gg)
_(fE,oH)
}
xC.wxXCkey=1
xC.wxXCkey=3
oD.wxXCkey=1
fE.wxXCkey=1
fE.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["common-row-title"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':common-row-title'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,18,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',19,e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',20,e,s,gg)
var hG=_mz(z,'styled-text',['lines',21,'text',1],[],e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,23,e,s,gg)){cF.wxVkey=1
var oH=_v()
_(cF,oH)
var cI=function(lK,oJ,aL,gg){
var eN=_v()
_(aL,eN)
if(_oz(z,26,lK,oJ,gg)){eN.wxVkey=1
var bO=_mz(z,'image',['class',27,'src',1],[],lK,oJ,gg)
_(eN,bO)
}
eN.wxXCkey=1
eN.wxXCkey=3
return aL
}
oH.wxXCkey=4
_2z(z,24,cI,e,s,gg,oH,'item','index','index')
}
cF.wxXCkey=1
cF.wxXCkey=3
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,29,e,s,gg)){oD.wxVkey=1
var oP=_v()
_(oD,oP)
var xQ=function(fS,oR,cT,gg){
var oV=_v()
_(cT,oV)
if(_oz(z,32,fS,oR,gg)){oV.wxVkey=1
var cW=_mz(z,'image',['class',33,'src',1,'style',2],[],fS,oR,gg)
_(oV,cW)
}
oV.wxXCkey=1
oV.wxXCkey=3
return cT
}
oP.wxXCkey=4
_2z(z,30,xQ,e,s,gg,oP,'item','index','index')
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["common-double-row-title"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':common-double-row-title'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',37,e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',38,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,39,e,s,gg)){oD.wxVkey=1
}
var fE=_v()
_(xC,fE)
if(_oz(z,40,e,s,gg)){fE.wxVkey=1
}
oD.wxXCkey=1
fE.wxXCkey=1
_(oB,xC)
var cF=_v()
_(oB,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,43,cI,oH,gg)){aL.wxVkey=1
var tM=_mz(z,'image',['class',44,'src',1,'style',2],[],cI,oH,gg)
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
return oJ
}
cF.wxXCkey=4
_2z(z,41,hG,e,s,gg,cF,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["common-row-score"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':common-row-score'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_n('view')
_rz(z,oB,'class',48,e,s,gg)
var oD=_mz(z,'view',['class',49,'style',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,51,e,s,gg)){fE.wxVkey=1
var aL=_mz(z,'image',['class',52,'src',1,'style',2],[],e,s,gg)
_(fE,aL)
}
var cF=_v()
_(oD,cF)
if(_oz(z,55,e,s,gg)){cF.wxVkey=1
}
var hG=_v()
_(oD,hG)
if(_oz(z,56,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(oD,oH)
if(_oz(z,57,e,s,gg)){oH.wxVkey=1
}
var cI=_v()
_(oD,cI)
if(_oz(z,58,e,s,gg)){cI.wxVkey=1
}
var oJ=_v()
_(oD,oJ)
if(_oz(z,59,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(oD,lK)
if(_oz(z,60,e,s,gg)){lK.wxVkey=1
}
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
hG.wxXCkey=1
oH.wxXCkey=1
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,61,e,s,gg)){xC.wxVkey=1
var tM=_mz(z,'view',['class',62,'style',1],[],e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,64,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,65,e,s,gg)){bO.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
_(xC,tM)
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
d_[x[3]]["wm_eatery_zong"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':wm_eatery_zong'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',67,'class',1,'data-gatherindex',2,'data-templateindex',3,'data-type',4],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=_oz(z,73,e,s,gg)
var fE=_gd(x[3],oD,e_,d_)
if(fE){
var cF=_1z(z,72,e,s,gg) || {}
var cur_globalf=gg.f
xC.wxXCkey=3
fE(cF,cF,xC,gg)
gg.f=cur_globalf
}
else _w(oD,x[3],1,4385)
var hG=_n('view')
_rz(z,hG,'class',74,e,s,gg)
var oP=_v()
_(hG,oP)
var xQ=_oz(z,76,e,s,gg)
var oR=_gd(x[3],xQ,e_,d_)
if(oR){
var fS=_1z(z,75,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[3],1,4475)
var cT=_v()
_(hG,cT)
var hU=_oz(z,78,e,s,gg)
var oV=_gd(x[3],hU,e_,d_)
if(oV){
var cW=_1z(z,77,e,s,gg) || {}
var cur_globalf=gg.f
cT.wxXCkey=3
oV(cW,cW,cT,gg)
gg.f=cur_globalf
}
else _w(hU,x[3],1,4535)
var oH=_v()
_(hG,oH)
if(_oz(z,79,e,s,gg)){oH.wxVkey=1
var oX=_n('view')
_rz(z,oX,'class',80,e,s,gg)
var aZ=_v()
_(oX,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_mz(z,'styled-text',['class',83,'lineHeight',1,'lines',2,'text',3],[],b3,e2,gg)
_(o4,o6)
return o4
}
aZ.wxXCkey=4
_2z(z,81,t1,e,s,gg,aZ,'item','index','index')
var lY=_v()
_(oX,lY)
if(_oz(z,87,e,s,gg)){lY.wxVkey=1
}
lY.wxXCkey=1
_(oH,oX)
}
var cI=_v()
_(hG,cI)
if(_oz(z,88,e,s,gg)){cI.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',89,e,s,gg)
var c8=_v()
_(f7,c8)
if(_oz(z,90,e,s,gg)){c8.wxVkey=1
}
var h9=_v()
_(f7,h9)
if(_oz(z,91,e,s,gg)){h9.wxVkey=1
}
c8.wxXCkey=1
h9.wxXCkey=1
_(cI,f7)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,92,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(hG,lK)
if(_oz(z,93,e,s,gg)){lK.wxVkey=1
var o0=_mz(z,'styled-text',['class',94,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(lK,o0)
}
var aL=_v()
_(hG,aL)
if(_oz(z,98,e,s,gg)){aL.wxVkey=1
var cAB=_mz(z,'styled-text',['class',99,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(aL,cAB)
}
var tM=_v()
_(hG,tM)
if(_oz(z,103,e,s,gg)){tM.wxVkey=1
var oBB=_n('view')
_rz(z,oBB,'class',104,e,s,gg)
var lCB=_v()
_(oBB,lCB)
if(_oz(z,105,e,s,gg)){lCB.wxVkey=1
var aDB=_n('tag-v6')
_rz(z,aDB,'tag',106,e,s,gg)
_(lCB,aDB)
}
var tEB=_v()
_(oBB,tEB)
var eFB=function(oHB,bGB,xIB,gg){
var fKB=_n('tag-v6')
_rz(z,fKB,'tag',109,oHB,bGB,gg)
_(xIB,fKB)
return xIB
}
tEB.wxXCkey=4
_2z(z,107,eFB,e,s,gg,tEB,'item','index','index')
lCB.wxXCkey=1
lCB.wxXCkey=3
_(tM,oBB)
}
var eN=_v()
_(hG,eN)
if(_oz(z,110,e,s,gg)){eN.wxVkey=1
var cLB=_v()
_(eN,cLB)
var hMB=function(cOB,oNB,oPB,gg){
var aRB=_n('tag-v6')
_rz(z,aRB,'tag',113,cOB,oNB,gg)
_(oPB,aRB)
return oPB
}
cLB.wxXCkey=4
_2z(z,111,hMB,e,s,gg,cLB,'item','index','index')
}
var bO=_v()
_(hG,bO)
if(_oz(z,114,e,s,gg)){bO.wxVkey=1
var tSB=_v()
_(bO,tSB)
var eTB=function(oVB,bUB,xWB,gg){
var fYB=_v()
_(xWB,fYB)
if(_oz(z,119,oVB,bUB,gg)){fYB.wxVkey=1
var cZB=_mz(z,'view',['bind:tap',120,'class',1,'data-elementindex',2,'data-gatherindex',3,'data-templateindex',4,'data-type',5],[],oVB,bUB,gg)
var c3B=_n('view')
_rz(z,c3B,'class',126,oVB,bUB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,127,oVB,bUB,gg)){o4B.wxVkey=1
var t7B=_mz(z,'image',['mode',128,'src',1,'style',2],[],oVB,bUB,gg)
_(o4B,t7B)
}
var e8B=_mz(z,'image',['class',131,'mode',1,'src',2],[],oVB,bUB,gg)
_(c3B,e8B)
var l5B=_v()
_(c3B,l5B)
if(_oz(z,134,oVB,bUB,gg)){l5B.wxVkey=1
var b9B=_mz(z,'styled-text',['class',135,'lines',1,'text',2],[],oVB,bUB,gg)
_(l5B,b9B)
}
var a6B=_v()
_(c3B,a6B)
if(_oz(z,138,oVB,bUB,gg)){a6B.wxVkey=1
var o0B=_mz(z,'styled-text',['lines',139,'text',1],[],oVB,bUB,gg)
_(a6B,o0B)
}
o4B.wxXCkey=1
o4B.wxXCkey=3
l5B.wxXCkey=1
l5B.wxXCkey=3
a6B.wxXCkey=1
a6B.wxXCkey=3
_(cZB,c3B)
var h1B=_v()
_(cZB,h1B)
if(_oz(z,141,oVB,bUB,gg)){h1B.wxVkey=1
var xAC=_mz(z,'styled-text',['lineHeight',142,'lines',1,'text',2],[],oVB,bUB,gg)
_(h1B,xAC)
}
var o2B=_v()
_(cZB,o2B)
if(_oz(z,145,oVB,bUB,gg)){o2B.wxVkey=1
var oBC=_n('view')
_rz(z,oBC,'class',146,oVB,bUB,gg)
var fCC=_v()
_(oBC,fCC)
if(_oz(z,147,oVB,bUB,gg)){fCC.wxVkey=1
var oFC=_mz(z,'styled-text',['lineHeight',148,'lines',1,'text',2],[],oVB,bUB,gg)
_(fCC,oFC)
}
var cDC=_v()
_(oBC,cDC)
if(_oz(z,151,oVB,bUB,gg)){cDC.wxVkey=1
var cGC=_mz(z,'styled-text',['lineHeight',152,'lines',1,'text',2],[],oVB,bUB,gg)
_(cDC,cGC)
}
var hEC=_v()
_(oBC,hEC)
if(_oz(z,155,oVB,bUB,gg)){hEC.wxVkey=1
var oHC=_mz(z,'styled-text',['lineHeight',156,'lines',1,'text',2],[],oVB,bUB,gg)
_(hEC,oHC)
}
fCC.wxXCkey=1
fCC.wxXCkey=3
cDC.wxXCkey=1
cDC.wxXCkey=3
hEC.wxXCkey=1
hEC.wxXCkey=3
_(o2B,oBC)
}
h1B.wxXCkey=1
h1B.wxXCkey=3
o2B.wxXCkey=1
o2B.wxXCkey=3
_(fYB,cZB)
}
fYB.wxXCkey=1
fYB.wxXCkey=3
return xWB
}
tSB.wxXCkey=4
_2z(z,117,eTB,e,s,gg,tSB,'element','elementIndex','elementIndex')
}
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
eN.wxXCkey=1
eN.wxXCkey=3
bO.wxXCkey=1
bO.wxXCkey=3
_(oB,hG)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["miniprogram_wm"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':miniprogram_wm'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,161,e,s,gg)
var oD=_gd(x[3],xC,e_,d_)
if(oD){
var fE=_1z(z,160,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[3],1,8131)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["miniprogram_eatery"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':miniprogram_eatery'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,164,e,s,gg)
var oD=_gd(x[3],xC,e_,d_)
if(oD){
var fE=_1z(z,163,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[3],1,8382)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["miniprogram_zong"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':miniprogram_zong'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',166,'class',1,'data-gatherindex',2,'data-templateindex',3,'data-type',4],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',171,e,s,gg)
var fE=_v()
_(oD,fE)
var cF=_oz(z,173,e,s,gg)
var hG=_gd(x[3],cF,e_,d_)
if(hG){
var oH=_1z(z,172,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[3],1,8891)
var cI=_n('view')
_rz(z,cI,'class',174,e,s,gg)
var eN=_v()
_(cI,eN)
var bO=_oz(z,176,e,s,gg)
var oP=_gd(x[3],bO,e_,d_)
if(oP){
var xQ=_1z(z,175,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[3],1,8981)
var oR=_v()
_(cI,oR)
var fS=_oz(z,178,e,s,gg)
var cT=_gd(x[3],fS,e_,d_)
if(cT){
var hU=_1z(z,177,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[3],1,9041)
var oJ=_v()
_(cI,oJ)
if(_oz(z,179,e,s,gg)){oJ.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',180,e,s,gg)
var cW=_v()
_(oV,cW)
if(_oz(z,181,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(oV,oX)
if(_oz(z,182,e,s,gg)){oX.wxVkey=1
}
cW.wxXCkey=1
oX.wxXCkey=1
_(oJ,oV)
}
var lK=_v()
_(cI,lK)
if(_oz(z,183,e,s,gg)){lK.wxVkey=1
var lY=_v()
_(lK,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_n('tag-v6')
_rz(z,x5,'tag',186,e2,t1,gg)
_(b3,x5)
return b3
}
lY.wxXCkey=4
_2z(z,184,aZ,e,s,gg,lY,'item','index','index')
}
var aL=_v()
_(cI,aL)
if(_oz(z,187,e,s,gg)){aL.wxVkey=1
var o6=_mz(z,'styled-text',['class',188,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(aL,o6)
}
var tM=_v()
_(cI,tM)
if(_oz(z,192,e,s,gg)){tM.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',193,e,s,gg)
var c8=_mz(z,'image',['class',194,'src',1],[],e,s,gg)
_(f7,c8)
var h9=_mz(z,'styled-text',['class',196,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(f7,h9)
var o0=_mz(z,'image',['class',200,'src',1],[],e,s,gg)
_(f7,o0)
_(tM,f7)
}
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
_(oD,cI)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,202,e,s,gg)){xC.wxVkey=1
var cAB=_n('view')
_rz(z,cAB,'class',203,e,s,gg)
var lCB=_v()
_(cAB,lCB)
var aDB=function(eFB,tEB,bGB,gg){
var xIB=_v()
_(bGB,xIB)
if(_oz(z,208,eFB,tEB,gg)){xIB.wxVkey=1
var oJB=_mz(z,'view',['bindtap',209,'class',1,'data-elementindex',2,'data-gatherindex',3,'data-templateindex',4,'data-type',5],[],eFB,tEB,gg)
var fKB=_n('view')
_rz(z,fKB,'class',215,eFB,tEB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,216,eFB,tEB,gg)){cLB.wxVkey=1
var cOB=_mz(z,'styled-text',['class',217,'lines',1,'text',2],[],eFB,tEB,gg)
_(cLB,cOB)
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,220,eFB,tEB,gg)){hMB.wxVkey=1
var oPB=_mz(z,'styled-text',['class',221,'lines',1,'text',2],[],eFB,tEB,gg)
_(hMB,oPB)
}
var oNB=_v()
_(fKB,oNB)
if(_oz(z,224,eFB,tEB,gg)){oNB.wxVkey=1
var lQB=_mz(z,'image',['src',225,'style',1],[],eFB,tEB,gg)
_(oNB,lQB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
hMB.wxXCkey=3
oNB.wxXCkey=1
oNB.wxXCkey=3
_(oJB,fKB)
var aRB=_n('view')
_rz(z,aRB,'class',227,eFB,tEB,gg)
var eTB=_n('view')
_rz(z,eTB,'class',228,eFB,tEB,gg)
var bUB=_v()
_(eTB,bUB)
if(_oz(z,229,eFB,tEB,gg)){bUB.wxVkey=1
var fYB=_mz(z,'image',['class',230,'src',1,'style',2],[],eFB,tEB,gg)
_(bUB,fYB)
}
var oVB=_v()
_(eTB,oVB)
if(_oz(z,233,eFB,tEB,gg)){oVB.wxVkey=1
var cZB=_mz(z,'styled-text',['class',234,'lineHeight',1,'lines',2,'text',3],[],eFB,tEB,gg)
_(oVB,cZB)
}
var xWB=_v()
_(eTB,xWB)
if(_oz(z,238,eFB,tEB,gg)){xWB.wxVkey=1
}
var oXB=_v()
_(eTB,oXB)
if(_oz(z,239,eFB,tEB,gg)){oXB.wxVkey=1
var h1B=_mz(z,'image',['src',240,'style',1],[],eFB,tEB,gg)
_(oXB,h1B)
}
bUB.wxXCkey=1
bUB.wxXCkey=3
oVB.wxXCkey=1
oVB.wxXCkey=3
xWB.wxXCkey=1
oXB.wxXCkey=1
oXB.wxXCkey=3
_(aRB,eTB)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,242,eFB,tEB,gg)){tSB.wxVkey=1
var o2B=_n('view')
_rz(z,o2B,'class',243,eFB,tEB,gg)
var c3B=_mz(z,'view',['catchtap',244,'class',1,'data-elementindex',2,'data-gatherindex',3,'data-templateindex',4,'data-type',5],[],eFB,tEB,gg)
var o4B=_v()
_(c3B,o4B)
if(_oz(z,250,eFB,tEB,gg)){o4B.wxVkey=1
var l5B=_n('tag-v6')
_rz(z,l5B,'tag',251,eFB,tEB,gg)
_(o4B,l5B)
}
o4B.wxXCkey=1
o4B.wxXCkey=3
_(o2B,c3B)
var a6B=_v()
_(o2B,a6B)
var t7B=function(b9B,e8B,o0B,gg){
var oBC=_n('tag-v6')
_rz(z,oBC,'tag',255,b9B,e8B,gg)
_(o0B,oBC)
return o0B
}
a6B.wxXCkey=4
_2z(z,253,t7B,eFB,tEB,gg,a6B,'tag','index','index')
_(tSB,o2B)
}
tSB.wxXCkey=1
tSB.wxXCkey=3
_(oJB,aRB)
_(xIB,oJB)
}
xIB.wxXCkey=1
xIB.wxXCkey=3
return bGB
}
lCB.wxXCkey=4
_2z(z,206,aDB,e,s,gg,lCB,'element','elementIndex','elementIndex')
var oBB=_v()
_(cAB,oBB)
if(_oz(z,256,e,s,gg)){oBB.wxVkey=1
var fCC=_mz(z,'view',['catchtap',257,'class',1,'data-clicktype',2,'data-elementindex',3,'data-gatherindex',4,'data-templateindex',5,'data-type',6],[],e,s,gg)
var cDC=_mz(z,'image',['src',264,'style',1],[],e,s,gg)
_(fCC,cDC)
_(oBB,fCC)
}
oBB.wxXCkey=1
oBB.wxXCkey=3
_(xC,cAB)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["search_dz_header84_bottom_text_price_left"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':search_dz_header84_bottom_text_price_left'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',267,'class',1,'data-gatherindex',2,'data-templateindex',3,'data-type',4],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',272,e,s,gg)
var fE=_v()
_(oD,fE)
var cF=_oz(z,274,e,s,gg)
var hG=_gd(x[3],cF,e_,d_)
if(hG){
var oH=_1z(z,273,e,s,gg) || {}
var cur_globalf=gg.f
fE.wxXCkey=3
hG(oH,oH,fE,gg)
gg.f=cur_globalf
}
else _w(cF,x[3],1,12945)
var cI=_n('view')
_rz(z,cI,'class',275,e,s,gg)
var eN=_v()
_(cI,eN)
var bO=_oz(z,277,e,s,gg)
var oP=_gd(x[3],bO,e_,d_)
if(oP){
var xQ=_1z(z,276,e,s,gg) || {}
var cur_globalf=gg.f
eN.wxXCkey=3
oP(xQ,xQ,eN,gg)
gg.f=cur_globalf
}
else _w(bO,x[3],1,13035)
var oR=_v()
_(cI,oR)
var fS=_oz(z,279,e,s,gg)
var cT=_gd(x[3],fS,e_,d_)
if(cT){
var hU=_1z(z,278,e,s,gg) || {}
var cur_globalf=gg.f
oR.wxXCkey=3
cT(hU,hU,oR,gg)
gg.f=cur_globalf
}
else _w(fS,x[3],1,13095)
var oJ=_v()
_(cI,oJ)
if(_oz(z,280,e,s,gg)){oJ.wxVkey=1
var oV=_n('view')
_rz(z,oV,'class',281,e,s,gg)
var oX=_n('view')
_rz(z,oX,'class',282,e,s,gg)
var lY=_v()
_(oX,lY)
if(_oz(z,283,e,s,gg)){lY.wxVkey=1
}
var aZ=_v()
_(oX,aZ)
if(_oz(z,284,e,s,gg)){aZ.wxVkey=1
}
lY.wxXCkey=1
aZ.wxXCkey=1
_(oV,oX)
var cW=_v()
_(oV,cW)
if(_oz(z,285,e,s,gg)){cW.wxVkey=1
}
cW.wxXCkey=1
_(oJ,oV)
}
var lK=_v()
_(cI,lK)
if(_oz(z,286,e,s,gg)){lK.wxVkey=1
var t1=_v()
_(lK,t1)
var e2=function(o4,b3,x5,gg){
var f7=_n('tag-v6')
_rz(z,f7,'tag',289,o4,b3,gg)
_(x5,f7)
return x5
}
t1.wxXCkey=4
_2z(z,287,e2,e,s,gg,t1,'item','index','index')
}
var aL=_v()
_(cI,aL)
if(_oz(z,290,e,s,gg)){aL.wxVkey=1
var c8=_mz(z,'styled-text',['class',291,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(aL,c8)
}
var tM=_v()
_(cI,tM)
if(_oz(z,295,e,s,gg)){tM.wxVkey=1
var h9=_n('view')
_rz(z,h9,'class',296,e,s,gg)
var o0=_mz(z,'image',['class',297,'src',1],[],e,s,gg)
_(h9,o0)
var cAB=_mz(z,'styled-text',['class',299,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(h9,cAB)
var oBB=_mz(z,'image',['class',303,'src',1],[],e,s,gg)
_(h9,oBB)
_(tM,h9)
}
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
aL.wxXCkey=1
aL.wxXCkey=3
tM.wxXCkey=1
tM.wxXCkey=3
_(oD,cI)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,305,e,s,gg)){xC.wxVkey=1
var lCB=_v()
_(xC,lCB)
var aDB=function(eFB,tEB,bGB,gg){
var xIB=_v()
_(bGB,xIB)
if(_oz(z,310,eFB,tEB,gg)){xIB.wxVkey=1
var oJB=_mz(z,'view',['bindtap',311,'class',1,'data-elementindex',2,'data-gatherindex',3,'data-templateindex',4,'data-type',5],[],eFB,tEB,gg)
var fKB=_n('view')
_rz(z,fKB,'class',317,eFB,tEB,gg)
var cLB=_v()
_(fKB,cLB)
if(_oz(z,318,eFB,tEB,gg)){cLB.wxVkey=1
var oNB=_mz(z,'styled-text',['class',319,'lines',1,'text',2],[],eFB,tEB,gg)
_(cLB,oNB)
}
var hMB=_v()
_(fKB,hMB)
if(_oz(z,322,eFB,tEB,gg)){hMB.wxVkey=1
var cOB=_n('tag-v6')
_rz(z,cOB,'tag',323,eFB,tEB,gg)
_(hMB,cOB)
}
cLB.wxXCkey=1
cLB.wxXCkey=3
hMB.wxXCkey=1
hMB.wxXCkey=3
_(oJB,fKB)
var oPB=_n('view')
_rz(z,oPB,'class',324,eFB,tEB,gg)
var aRB=_n('view')
_rz(z,aRB,'class',325,eFB,tEB,gg)
var tSB=_v()
_(aRB,tSB)
if(_oz(z,326,eFB,tEB,gg)){tSB.wxVkey=1
var oXB=_n('tag-v6')
_rz(z,oXB,'tag',327,eFB,tEB,gg)
_(tSB,oXB)
}
var eTB=_v()
_(aRB,eTB)
if(_oz(z,328,eFB,tEB,gg)){eTB.wxVkey=1
var fYB=_mz(z,'image',['class',329,'src',1,'style',2],[],eFB,tEB,gg)
_(eTB,fYB)
}
var bUB=_v()
_(aRB,bUB)
if(_oz(z,332,eFB,tEB,gg)){bUB.wxVkey=1
var cZB=_mz(z,'styled-text',['class',333,'lineHeight',1,'lines',2,'text',3],[],eFB,tEB,gg)
_(bUB,cZB)
}
var oVB=_v()
_(aRB,oVB)
if(_oz(z,337,eFB,tEB,gg)){oVB.wxVkey=1
}
var xWB=_v()
_(aRB,xWB)
if(_oz(z,338,eFB,tEB,gg)){xWB.wxVkey=1
var h1B=_mz(z,'image',['src',339,'style',1],[],eFB,tEB,gg)
_(xWB,h1B)
}
tSB.wxXCkey=1
tSB.wxXCkey=3
eTB.wxXCkey=1
eTB.wxXCkey=3
bUB.wxXCkey=1
bUB.wxXCkey=3
oVB.wxXCkey=1
xWB.wxXCkey=1
xWB.wxXCkey=3
_(oPB,aRB)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,341,eFB,tEB,gg)){lQB.wxVkey=1
var o2B=_v()
_(lQB,o2B)
var c3B=function(l5B,o4B,a6B,gg){
var e8B=_n('tag-v6')
_rz(z,e8B,'tag',345,l5B,o4B,gg)
_(a6B,e8B)
return a6B
}
o2B.wxXCkey=4
_2z(z,343,c3B,eFB,tEB,gg,o2B,'tag','index','index')
}
lQB.wxXCkey=1
lQB.wxXCkey=3
_(oJB,oPB)
_(xIB,oJB)
}
xIB.wxXCkey=1
xIB.wxXCkey=3
return bGB
}
lCB.wxXCkey=4
_2z(z,308,aDB,e,s,gg,lCB,'element','elementIndex','elementIndex')
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["miniprogram_zongV2"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':miniprogram_zongV2'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,348,e,s,gg)
var oD=_gd(x[3],xC,e_,d_)
if(oD){
var fE=_1z(z,347,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[3],1,15854)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["hotel-tour-price-tag"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':hotel-tour-price-tag'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,350,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',351,e,s,gg)
var oD=_v()
_(xC,oD)
if(_oz(z,352,e,s,gg)){oD.wxVkey=1
var cF=_mz(z,'styled-text',['class',353,'lineHeight',1,'text',2],[],e,s,gg)
_(oD,cF)
}
var fE=_v()
_(xC,fE)
if(_oz(z,356,e,s,gg)){fE.wxVkey=1
var hG=_mz(z,'view',['catchtap',357,'class',1,'data-gatherindex',2,'data-templateindex',3,'data-type',4],[],e,s,gg)
var oH=_mz(z,'image',['src',362,'style',1],[],e,s,gg)
_(hG,oH)
_(fE,hG)
}
oD.wxXCkey=1
oD.wxXCkey=3
fE.wxXCkey=1
fE.wxXCkey=3
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["miniprogram_hotel"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':miniprogram_hotel'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',365,'class',1,'data-gatherindex',2,'data-templateindex',3,'data-type',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',370,e,s,gg)
var fE=_mz(z,'image',['class',371,'mode',1,'src',2,'webp',3],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,375,e,s,gg)){oD.wxVkey=1
var cF=_mz(z,'image',['class',376,'mode',1,'src',2,'style',3],[],e,s,gg)
_(oD,cF)
}
var hG=_n('view')
_rz(z,hG,'class',380,e,s,gg)
var oH=_v()
_(hG,oH)
if(_oz(z,381,e,s,gg)){oH.wxVkey=1
var lK=_mz(z,'image',['class',382,'src',1,'style',2],[],e,s,gg)
_(oH,lK)
}
var cI=_v()
_(hG,cI)
if(_oz(z,385,e,s,gg)){cI.wxVkey=1
var aL=_mz(z,'image',['class',386,'mode',1,'src',2],[],e,s,gg)
_(cI,aL)
}
var oJ=_v()
_(hG,oJ)
if(_oz(z,389,e,s,gg)){oJ.wxVkey=1
}
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
oJ.wxXCkey=1
_(xC,hG)
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
var tM=_n('view')
_rz(z,tM,'class',390,e,s,gg)
var bO=_v()
_(tM,bO)
var oP=_oz(z,392,e,s,gg)
var xQ=_gd(x[3],oP,e_,d_)
if(xQ){
var oR=_1z(z,391,e,s,gg) || {}
var cur_globalf=gg.f
bO.wxXCkey=3
xQ(oR,oR,bO,gg)
gg.f=cur_globalf
}
else _w(oP,x[3],1,18322)
var fS=_n('view')
_rz(z,fS,'class',393,e,s,gg)
var cT=_v()
_(fS,cT)
if(_oz(z,394,e,s,gg)){cT.wxVkey=1
var aZ=_mz(z,'image',['class',395,'src',1,'style',2],[],e,s,gg)
_(cT,aZ)
}
var hU=_v()
_(fS,hU)
if(_oz(z,398,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(fS,oV)
if(_oz(z,399,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(fS,cW)
if(_oz(z,400,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(fS,oX)
if(_oz(z,401,e,s,gg)){oX.wxVkey=1
var t1=_mz(z,'styled-text',['class',402,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(oX,t1)
}
var lY=_v()
_(fS,lY)
if(_oz(z,406,e,s,gg)){lY.wxVkey=1
var e2=_mz(z,'styled-text',['class',407,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(lY,e2)
}
cT.wxXCkey=1
cT.wxXCkey=3
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
oX.wxXCkey=3
lY.wxXCkey=1
lY.wxXCkey=3
_(tM,fS)
var eN=_v()
_(tM,eN)
if(_oz(z,411,e,s,gg)){eN.wxVkey=1
var b3=_n('view')
_rz(z,b3,'class',412,e,s,gg)
var o4=_v()
_(b3,o4)
if(_oz(z,413,e,s,gg)){o4.wxVkey=1
var o6=_v()
_(o4,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_mz(z,'styled-text',['class',416,'lineHeight',1,'lines',2,'text',3],[],h9,c8,gg)
_(o0,oBB)
return o0
}
o6.wxXCkey=4
_2z(z,414,f7,e,s,gg,o6,'item','index','index')
}
else if(_oz(z,420,e,s,gg)){o4.wxVkey=2
var lCB=_v()
_(o4,lCB)
if(_oz(z,421,e,s,gg)){lCB.wxVkey=1
}
var aDB=_v()
_(o4,aDB)
if(_oz(z,422,e,s,gg)){aDB.wxVkey=1
}
lCB.wxXCkey=1
aDB.wxXCkey=1
}
var x5=_v()
_(b3,x5)
if(_oz(z,423,e,s,gg)){x5.wxVkey=1
}
o4.wxXCkey=1
o4.wxXCkey=3
x5.wxXCkey=1
_(eN,b3)
}
var tEB=_n('view')
_rz(z,tEB,'class',424,e,s,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,425,e,s,gg)){eFB.wxVkey=1
var oHB=_n('view')
_rz(z,oHB,'class',426,e,s,gg)
var oJB=_v()
_(oHB,oJB)
var fKB=function(hMB,cLB,oNB,gg){
var oPB=_n('tag-v6')
_rz(z,oPB,'tag',429,hMB,cLB,gg)
_(oNB,oPB)
return oNB
}
oJB.wxXCkey=4
_2z(z,427,fKB,e,s,gg,oJB,'item','index','index')
var xIB=_v()
_(oHB,xIB)
if(_oz(z,430,e,s,gg)){xIB.wxVkey=1
var lQB=_v()
_(xIB,lQB)
var aRB=_oz(z,432,e,s,gg)
var tSB=_gd(x[3],aRB,e_,d_)
if(tSB){
var eTB=_1z(z,431,e,s,gg) || {}
var cur_globalf=gg.f
lQB.wxXCkey=3
tSB(eTB,eTB,lQB,gg)
gg.f=cur_globalf
}
else _w(aRB,x[3],1,20096)
}
xIB.wxXCkey=1
_(eFB,oHB)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,433,e,s,gg)){bGB.wxVkey=1
var bUB=_n('view')
_rz(z,bUB,'class',434,e,s,gg)
var oVB=_n('view')
_rz(z,oVB,'class',435,e,s,gg)
var xWB=_v()
_(oVB,xWB)
if(_oz(z,436,e,s,gg)){xWB.wxVkey=1
var fYB=_mz(z,'styled-text',['class',437,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(xWB,fYB)
}
var oXB=_v()
_(oVB,oXB)
if(_oz(z,441,e,s,gg)){oXB.wxVkey=1
var cZB=_mz(z,'styled-text',['class',442,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(oXB,cZB)
}
xWB.wxXCkey=1
xWB.wxXCkey=3
oXB.wxXCkey=1
oXB.wxXCkey=3
_(bUB,oVB)
var h1B=_v()
_(bUB,h1B)
var o2B=_oz(z,447,e,s,gg)
var c3B=_gd(x[3],o2B,e_,d_)
if(c3B){
var o4B=_1z(z,446,e,s,gg) || {}
var cur_globalf=gg.f
h1B.wxXCkey=3
c3B(o4B,o4B,h1B,gg)
gg.f=cur_globalf
}
else _w(o2B,x[3],1,20582)
_(bGB,bUB)
}
eFB.wxXCkey=1
eFB.wxXCkey=3
bGB.wxXCkey=1
bGB.wxXCkey=3
_(tM,tEB)
eN.wxXCkey=1
eN.wxXCkey=3
_(oB,tM)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["miniprogram_tour"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':miniprogram_tour'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=_oz(z,450,e,s,gg)
var oD=_gd(x[3],xC,e_,d_)
if(oD){
var fE=_1z(z,449,e,s,gg) || {}
var cur_globalf=gg.f
oB.wxXCkey=3
oD(fE,fE,oB,gg)
gg.f=cur_globalf
}
else _w(xC,x[3],1,20775)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["miniprogram_single_spu"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':miniprogram_single_spu'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',452,'class',1,'data-gatherindex',2,'data-templateindex',3,'data-type',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',457,e,s,gg)
var fE=_mz(z,'image',['class',458,'mode',1,'src',2,'style',3,'webp',4],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,463,e,s,gg)){oD.wxVkey=1
var cF=_mz(z,'styled-text',['class',464,'lines',1,'text',2],[],e,s,gg)
_(oD,cF)
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
var hG=_n('view')
_rz(z,hG,'class',467,e,s,gg)
var oJ=_mz(z,'styled-text',['lines',468,'text',1],[],e,s,gg)
_(hG,oJ)
var oH=_v()
_(hG,oH)
if(_oz(z,470,e,s,gg)){oH.wxVkey=1
var lK=_mz(z,'styled-text',['lines',471,'text',1],[],e,s,gg)
_(oH,lK)
}
var aL=_n('view')
_rz(z,aL,'class',473,e,s,gg)
var tM=_mz(z,'styled-text',['class',474,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(aL,tM)
var eN=_v()
_(aL,eN)
var bO=function(xQ,oP,oR,gg){
var cT=_mz(z,'styled-text',['class',480,'lineHeight',1,'lines',2,'text',3],[],xQ,oP,gg)
_(oR,cT)
return oR
}
eN.wxXCkey=4
_2z(z,478,bO,e,s,gg,eN,'item','index','index')
_(hG,aL)
var cI=_v()
_(hG,cI)
if(_oz(z,484,e,s,gg)){cI.wxVkey=1
var hU=_v()
_(cI,hU)
var oV=function(oX,cW,lY,gg){
var t1=_mz(z,'tag-v6',['class',487,'tag',1],[],oX,cW,gg)
_(lY,t1)
return lY
}
hU.wxXCkey=4
_2z(z,485,oV,e,s,gg,hU,'item','index','index')
}
oH.wxXCkey=1
oH.wxXCkey=3
cI.wxXCkey=1
cI.wxXCkey=3
_(oB,hG)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["miniprogram_double_spu"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':miniprogram_double_spu'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['bind:tap',490,'class',1,'data-gatherindex',2,'data-templateindex',3,'data-type',4],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',495,e,s,gg)
var fE=_mz(z,'image',['class',496,'mode',1,'src',2,'webp',3],[],e,s,gg)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,500,e,s,gg)){oD.wxVkey=1
var cF=_v()
_(oD,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
if(_oz(z,503,cI,oH,gg)){aL.wxVkey=1
var tM=_mz(z,'styled-text',['class',504,'lines',1,'text',2],[],cI,oH,gg)
_(aL,tM)
}
aL.wxXCkey=1
aL.wxXCkey=3
return oJ
}
cF.wxXCkey=4
_2z(z,501,hG,e,s,gg,cF,'item','index','index')
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
var eN=_n('view')
_rz(z,eN,'class',507,e,s,gg)
var oP=_mz(z,'styled-text',['lines',508,'text',1],[],e,s,gg)
_(eN,oP)
var bO=_v()
_(eN,bO)
if(_oz(z,510,e,s,gg)){bO.wxVkey=1
var xQ=_v()
_(bO,xQ)
var oR=function(cT,fS,hU,gg){
var cW=_n('view')
_rz(z,cW,'class',513,cT,fS,gg)
var oX=_v()
_(cW,oX)
if(_oz(z,514,cT,fS,gg)){oX.wxVkey=1
var lY=_mz(z,'image',['class',515,'src',1],[],cT,fS,gg)
_(oX,lY)
}
var aZ=_mz(z,'styled-text',['lines',517,'text',1],[],cT,fS,gg)
_(cW,aZ)
oX.wxXCkey=1
oX.wxXCkey=3
_(hU,cW)
return hU
}
xQ.wxXCkey=4
_2z(z,511,oR,e,s,gg,xQ,'item','index','index')
}
var t1=_n('view')
_rz(z,t1,'class',519,e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,520,e,s,gg)){e2.wxVkey=1
var o4=_mz(z,'styled-text',['class',521,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(e2,o4)
}
var b3=_v()
_(t1,b3)
if(_oz(z,525,e,s,gg)){b3.wxVkey=1
var x5=_n('tag-v6')
_rz(z,x5,'tag',526,e,s,gg)
_(b3,x5)
}
var o6=_v()
_(t1,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_mz(z,'styled-text',['class',529,'lineHeight',1,'text',2],[],h9,c8,gg)
_(o0,oBB)
return o0
}
o6.wxXCkey=4
_2z(z,527,f7,e,s,gg,o6,'item','index','index')
e2.wxXCkey=1
e2.wxXCkey=3
b3.wxXCkey=1
b3.wxXCkey=3
_(eN,t1)
bO.wxXCkey=1
bO.wxXCkey=3
_(oB,eN)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["bhy_funcD"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':bhy_funcD'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["bhy_funcR"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':bhy_funcR'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',534,'class',1,'data-gatherindex',2,'data-tapable',3,'data-templateindex',4,'data-type',5,'style',6],[],e,s,gg)
var oD=_mz(z,'styled-text',['lineHeight',541,'lines',1,'text',2],[],e,s,gg)
_(oB,oD)
var xC=_v()
_(oB,xC)
if(_oz(z,544,e,s,gg)){xC.wxVkey=1
var fE=_mz(z,'image',['class',545,'src',1],[],e,s,gg)
_(xC,fE)
}
xC.wxXCkey=1
xC.wxXCkey=3
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["bhy_funcL"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':bhy_funcL'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['catchtap',548,'class',1,'data-gatherindex',2,'data-templateindex',3],[],e,s,gg)
var xC=_mz(z,'image',['class',552,'src',1],[],e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["bhy_funcM"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':bhy_funcM'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',555,'data-gatherindex',1,'data-templateindex',2,'data-type',3,'style',4],[],e,s,gg)
var xC=_mz(z,'image',['class',560,'src',1,'style',2],[],e,s,gg)
_(oB,xC)
var oD=_v()
_(oB,oD)
var fE=function(hG,cF,oH,gg){
var oJ=_mz(z,'styled-text',['class',565,'lineHeight',1,'lines',2,'style',3,'text',4],[],hG,cF,gg)
_(oH,oJ)
return oH
}
oD.wxXCkey=4
_2z(z,563,fE,e,s,gg,oD,'item','index','index')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[3]]["noWaimaiAddress"]=function(e,s,r,gg){
var z=gz$gwx80_4()
var b=x[3]+':noWaimaiAddress'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result-v6.wxml"],"",1)
if(p_[b]){_wl(b,x[3]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',571,'data-gatherindex',1,'data-templateindex',2,'data-type',3],[],e,s,gg)
var oD=_mz(z,'image',['class',575,'src',1,'webp',2],[],e,s,gg)
_(oB,oD)
var fE=_mz(z,'styled-text',['class',578,'lineHeight',1,'lines',2,'text',3],[],e,s,gg)
_(oB,fE)
var xC=_v()
_(oB,xC)
if(_oz(z,582,e,s,gg)){xC.wxVkey=1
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
var m3=function(e,s,r,gg){
var z=gz$gwx80_4()
return r
}
e_[x[3]]={f:m3,j:[],i:[],ti:[],ic:[]}
d_[x[4]]={}
d_[x[4]]["search-result-moive-info"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':search-result-moive-info'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'view',['class',1,'id',1],[],e,s,gg)
var xC=_mz(z,'image',['class',3,'lazyLoad',1,'src',2],[],e,s,gg)
_(oB,xC)
var oD=_n('view')
_rz(z,oD,'class',6,e,s,gg)
var fE=_mz(z,'image',['class',7,'lazyLoad',1,'src',2],[],e,s,gg)
_(oD,fE)
var cF=_n('view')
_rz(z,cF,'class',10,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',11,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,12,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,13,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,14,e,s,gg)){aL.wxVkey=1
var tM=_v()
_(aL,tM)
if(_oz(z,15,e,s,gg)){tM.wxVkey=1
}
tM.wxXCkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(cF,cI)
var hG=_v()
_(cF,hG)
if(_oz(z,16,e,s,gg)){hG.wxVkey=1
}
var eN=_n('view')
_rz(z,eN,'class',17,e,s,gg)
var bO=_v()
_(eN,bO)
if(_oz(z,18,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,19,e,s,gg)){oP.wxVkey=1
var xQ=_v()
_(oP,xQ)
if(_oz(z,20,e,s,gg)){xQ.wxVkey=1
}
xQ.wxXCkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(cF,eN)
var oH=_v()
_(cF,oH)
if(_oz(z,21,e,s,gg)){oH.wxVkey=1
}
hG.wxXCkey=1
oH.wxXCkey=1
_(oD,cF)
_(oB,oD)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["search-result-moive-info-list"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':search-result-moive-info-list'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'scroll-view',['class',23,'id',1,'scrollX',2],[],e,s,gg)
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_mz(z,'navigator',['class',28,'url',1],[],cF,fE,gg)
var lK=_mz(z,'image',['class',30,'lazyLoad',1,'src',2],[],cF,fE,gg)
_(cI,lK)
var oJ=_v()
_(cI,oJ)
if(_oz(z,33,cF,fE,gg)){oJ.wxVkey=1
}
oJ.wxXCkey=1
_(hG,cI)
return hG
}
xC.wxXCkey=4
_2z(z,26,oD,e,s,gg,xC,'item','index','{{item.movieid}}')
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["more-offer"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':more-offer'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,38,fE,oD,gg)
var oJ=_gd(x[4],cI,e_,d_)
if(oJ){
var lK=_1z(z,37,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[4],1,2787)
return cF
}
oB.wxXCkey=2
_2z(z,35,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["food-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':food-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['itemIndex',40,'templateName',1,'type',2],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',43,e,s,gg)
var oD=_mz(z,'view',['bindtap',44,'class',1,'data-templateindex',2,'data-templatename',3],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',48,e,s,gg)
var hG=_mz(z,'image',['class',49,'lazyLoad',1,'src',2],[],e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,52,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(oD,fE)
var oH=_n('view')
_rz(z,oH,'class',53,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',54,e,s,gg)
var aL=_v()
_(cI,aL)
var tM=_oz(z,56,e,s,gg)
var eN=_gd(x[4],tM,e_,d_)
if(eN){
var bO=_1z(z,55,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[4],1,3500)
var oJ=_v()
_(cI,oJ)
if(_oz(z,57,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,58,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(oH,cI)
var oP=_n('view')
_rz(z,oP,'class',59,e,s,gg)
var xQ=_v()
_(oP,xQ)
if(_oz(z,60,e,s,gg)){xQ.wxVkey=1
}
var oR=_v()
_(oP,oR)
if(_oz(z,61,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(oP,fS)
if(_oz(z,62,e,s,gg)){fS.wxVkey=1
}
xQ.wxXCkey=1
oR.wxXCkey=1
fS.wxXCkey=1
_(oH,oP)
_(oD,oH)
_(xC,oD)
var cT=_n('view')
_rz(z,cT,'class',63,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,64,e,s,gg)){hU.wxVkey=1
var cW=_mz(z,'view',['bindtap',65,'class',1,'data-poiid',2],[],e,s,gg)
var oX=_mz(z,'image',['class',68,'src',1],[],e,s,gg)
_(cW,oX)
_(hU,cW)
}
var oV=_v()
_(cT,oV)
if(_oz(z,70,e,s,gg)){oV.wxVkey=1
var aZ=_v()
_(oV,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,73,b3,e2,gg)){o6.wxVkey=1
var f7=_mz(z,'view',['bindtap',74,'class',1,'data-elementindex',2,'data-templateindex',3,'data-templatename',4],[],b3,e2,gg)
var c8=_n('view')
_rz(z,c8,'class',79,b3,e2,gg)
var h9=_v()
_(c8,h9)
if(_oz(z,80,b3,e2,gg)){h9.wxVkey=1
}
var o0=_v()
_(c8,o0)
if(_oz(z,81,b3,e2,gg)){o0.wxVkey=1
}
h9.wxXCkey=1
o0.wxXCkey=1
_(f7,c8)
_(o6,f7)
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,71,t1,e,s,gg,aZ,'item','index','{{item.id}}')
var lY=_v()
_(oV,lY)
if(_oz(z,82,e,s,gg)){lY.wxVkey=1
var cAB=_mz(z,'view',['catchtap',83,'class',1,'data-id',2],[],e,s,gg)
var oBB=_v()
_(cAB,oBB)
if(_oz(z,86,e,s,gg)){oBB.wxVkey=1
var lCB=_mz(z,'image',['class',87,'src',1],[],e,s,gg)
_(oBB,lCB)
}
else{oBB.wxVkey=2
var aDB=_mz(z,'image',['class',89,'src',1],[],e,s,gg)
_(oBB,aDB)
}
oBB.wxXCkey=1
oBB.wxXCkey=3
oBB.wxXCkey=3
_(lY,cAB)
}
lY.wxXCkey=1
lY.wxXCkey=3
}
hU.wxXCkey=1
hU.wxXCkey=3
oV.wxXCkey=1
oV.wxXCkey=3
_(xC,cT)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["deep-suggest"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':deep-suggest'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
var xC=function(fE,oD,cF,gg){
var oH=_v()
_(cF,oH)
var cI=_oz(z,95,fE,oD,gg)
var oJ=_gd(x[4],cI,e_,d_)
if(oJ){
var lK=_1z(z,94,fE,oD,gg) || {}
var cur_globalf=gg.f
oH.wxXCkey=3
oJ(lK,lK,oH,gg)
gg.f=cur_globalf
}
else _w(cI,x[4],1,6064)
return cF
}
oB.wxXCkey=2
_2z(z,92,xC,e,s,gg,oB,'item','index','index')
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["p-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':p-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['itemIndex',97,'templateName',1,'type',2],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',100,'class',1,'data-templateindex',2,'data-templatename',3],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',104,e,s,gg)
var hG=_mz(z,'image',['class',105,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,109,e,s,gg)){fE.wxVkey=1
var oH=_mz(z,'image',['class',110,'lazyLoad',1,'mode',2,'src',3],[],e,s,gg)
_(fE,oH)
}
var cF=_v()
_(oD,cF)
if(_oz(z,114,e,s,gg)){cF.wxVkey=1
}
fE.wxXCkey=1
fE.wxXCkey=3
cF.wxXCkey=1
_(xC,oD)
var cI=_n('view')
_rz(z,cI,'class',115,e,s,gg)
var aL=_n('view')
_rz(z,aL,'class',116,e,s,gg)
var oP=_v()
_(aL,oP)
var xQ=_oz(z,118,e,s,gg)
var oR=_gd(x[4],xQ,e_,d_)
if(oR){
var fS=_1z(z,117,e,s,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[4],1,6963)
var tM=_v()
_(aL,tM)
if(_oz(z,119,e,s,gg)){tM.wxVkey=1
}
var eN=_v()
_(aL,eN)
if(_oz(z,120,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(aL,bO)
if(_oz(z,121,e,s,gg)){bO.wxVkey=1
}
tM.wxXCkey=1
eN.wxXCkey=1
bO.wxXCkey=1
_(cI,aL)
var cT=_n('view')
_rz(z,cT,'class',122,e,s,gg)
var hU=_v()
_(cT,hU)
if(_oz(z,123,e,s,gg)){hU.wxVkey=1
}
var oV=_v()
_(cT,oV)
if(_oz(z,124,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(cT,cW)
if(_oz(z,125,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(cT,oX)
if(_oz(z,126,e,s,gg)){oX.wxVkey=1
var lY=_mz(z,'image',['class',127,'mode',1,'src',2],[],e,s,gg)
_(oX,lY)
}
hU.wxXCkey=1
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
oX.wxXCkey=3
_(cI,cT)
var oJ=_v()
_(cI,oJ)
if(_oz(z,130,e,s,gg)){oJ.wxVkey=1
var aZ=_v()
_(oJ,aZ)
var t1=function(b3,e2,o4,gg){
var o6=_v()
_(o4,o6)
if(_oz(z,135,b3,e2,gg)){o6.wxVkey=1
}
o6.wxXCkey=1
return o4
}
aZ.wxXCkey=2
_2z(z,133,t1,e,s,gg,aZ,'descriptionsItem','dIndex','index')
}
var lK=_v()
_(cI,lK)
if(_oz(z,136,e,s,gg)){lK.wxVkey=1
var f7=_n('view')
_rz(z,f7,'class',137,e,s,gg)
var c8=_v()
_(f7,c8)
var h9=function(cAB,o0,oBB,gg){
var aDB=_mz(z,'observer',['elementIndex',142,'itemIndex',1,'templateName',2,'type',3],[],cAB,o0,gg)
var tEB=_mz(z,'view',['catchtap',146,'class',1,'data-elementindex',2,'data-templateindex',3,'data-templatename',4],[],cAB,o0,gg)
var bGB=_mz(z,'image',['lazyLoad',151,'src',1],[],cAB,o0,gg)
_(tEB,bGB)
var oHB=_mz(z,'styled-text',['lines',153,'text',1],[],cAB,o0,gg)
_(tEB,oHB)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,155,cAB,o0,gg)){eFB.wxVkey=1
}
eFB.wxXCkey=1
_(aDB,tEB)
_(oBB,aDB)
return oBB
}
c8.wxXCkey=4
_2z(z,140,h9,e,s,gg,c8,'subAbsItem','dIndex','index')
var xIB=_v()
_(f7,xIB)
var oJB=function(cLB,fKB,hMB,gg){
var cOB=_mz(z,'view',['catchtap',160,'class',1,'data-elementindex',2,'data-templateindex',3,'data-templatename',4],[],cLB,fKB,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,165,cLB,fKB,gg)){oPB.wxVkey=1
}
oPB.wxXCkey=1
_(hMB,cOB)
return hMB
}
xIB.wxXCkey=2
_2z(z,158,oJB,e,s,gg,xIB,'subAbsItem','dIndex','index')
_(lK,f7)
}
oJ.wxXCkey=1
lK.wxXCkey=1
lK.wxXCkey=3
_(xC,cI)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["j-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':j-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['itemIndex',167,'templateName',1,'type',2],[],e,s,gg)
var xC=_n('view')
_rz(z,xC,'class',170,e,s,gg)
var fE=_mz(z,'view',['bindtap',171,'class',1,'data-templateindex',2,'data-templatename',3],[],e,s,gg)
var cF=_n('view')
_rz(z,cF,'class',175,e,s,gg)
var cI=_mz(z,'image',['class',176,'lazyLoad',1,'src',2],[],e,s,gg)
_(cF,cI)
var hG=_v()
_(cF,hG)
if(_oz(z,179,e,s,gg)){hG.wxVkey=1
}
var oH=_v()
_(cF,oH)
if(_oz(z,180,e,s,gg)){oH.wxVkey=1
var oJ=_n('styled-text')
_rz(z,oJ,'text',181,e,s,gg)
_(oH,oJ)
}
hG.wxXCkey=1
oH.wxXCkey=1
oH.wxXCkey=3
_(fE,cF)
var lK=_n('view')
_rz(z,lK,'class',182,e,s,gg)
var eN=_n('view')
_rz(z,eN,'class',183,e,s,gg)
var xQ=_v()
_(eN,xQ)
var oR=_oz(z,185,e,s,gg)
var fS=_gd(x[4],oR,e_,d_)
if(fS){
var cT=_1z(z,184,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[4],1,10960)
var bO=_v()
_(eN,bO)
if(_oz(z,186,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,187,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(lK,eN)
var hU=_n('view')
_rz(z,hU,'class',188,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,189,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,190,e,s,gg)){cW.wxVkey=1
}
var oX=_v()
_(hU,oX)
if(_oz(z,191,e,s,gg)){oX.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
oX.wxXCkey=1
_(lK,hU)
var aL=_v()
_(lK,aL)
if(_oz(z,192,e,s,gg)){aL.wxVkey=1
var lY=_v()
_(aL,lY)
var aZ=function(e2,t1,b3,gg){
var x5=_v()
_(b3,x5)
if(_oz(z,197,e2,t1,gg)){x5.wxVkey=1
}
x5.wxXCkey=1
return b3
}
lY.wxXCkey=2
_2z(z,195,aZ,e,s,gg,lY,'descriptionsItem','dIndex','index')
}
var tM=_v()
_(lK,tM)
if(_oz(z,198,e,s,gg)){tM.wxVkey=1
}
aL.wxXCkey=1
tM.wxXCkey=1
_(fE,lK)
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,199,e,s,gg)){oD.wxVkey=1
var f7=_v()
_(oD,f7)
var c8=function(o0,h9,cAB,gg){
var lCB=_mz(z,'observer',['elementIndex',203,'itemIndex',1,'type',2],[],o0,h9,gg)
var aDB=_v()
_(lCB,aDB)
if(_oz(z,206,o0,h9,gg)){aDB.wxVkey=1
var tEB=_mz(z,'view',['bindtap',207,'class',1,'data-elementindex',2,'data-templateindex',3,'data-templatename',4],[],o0,h9,gg)
var eFB=_v()
_(tEB,eFB)
if(_oz(z,212,o0,h9,gg)){eFB.wxVkey=1
var xIB=_n('view')
_rz(z,xIB,'class',213,o0,h9,gg)
var oJB=_mz(z,'image',['class',214,'src',1],[],o0,h9,gg)
_(xIB,oJB)
var fKB=_mz(z,'styled-text',['maxLength',216,'mode',1,'text',2],[],o0,h9,gg)
_(xIB,fKB)
var cLB=_mz(z,'image',['class',219,'src',1],[],o0,h9,gg)
_(xIB,cLB)
_(eFB,xIB)
}
var bGB=_v()
_(tEB,bGB)
if(_oz(z,221,o0,h9,gg)){bGB.wxVkey=1
var hMB=_v()
_(bGB,hMB)
if(_oz(z,222,o0,h9,gg)){hMB.wxVkey=1
}
hMB.wxXCkey=1
}
var oHB=_v()
_(tEB,oHB)
if(_oz(z,223,o0,h9,gg)){oHB.wxVkey=1
var oNB=_n('styled-text')
_rz(z,oNB,'text',224,o0,h9,gg)
_(oHB,oNB)
}
eFB.wxXCkey=1
eFB.wxXCkey=3
bGB.wxXCkey=1
oHB.wxXCkey=1
oHB.wxXCkey=3
_(aDB,tEB)
}
aDB.wxXCkey=1
aDB.wxXCkey=3
_(cAB,lCB)
return cAB
}
f7.wxXCkey=4
_2z(z,201,c8,e,s,gg,f7,'abstractsItem','index','{{abstractsItem.dealId}}')
var o6=_v()
_(oD,o6)
if(_oz(z,225,e,s,gg)){o6.wxVkey=1
var cOB=_mz(z,'view',['catchtap',226,'class',1,'data-id',2],[],e,s,gg)
var oPB=_v()
_(cOB,oPB)
if(_oz(z,229,e,s,gg)){oPB.wxVkey=1
var lQB=_mz(z,'image',['class',230,'src',1],[],e,s,gg)
_(oPB,lQB)
}
else{oPB.wxVkey=2
var aRB=_mz(z,'image',['class',232,'src',1],[],e,s,gg)
_(oPB,aRB)
}
oPB.wxXCkey=1
oPB.wxXCkey=3
oPB.wxXCkey=3
_(o6,cOB)
}
o6.wxXCkey=1
o6.wxXCkey=3
}
oD.wxXCkey=1
oD.wxXCkey=3
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["l-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':l-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['itemIndex',235,'templateName',1,'type',2],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',238,'class',1,'data-templateindex',2,'data-templatename',3],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',242,e,s,gg)
var cF=_mz(z,'image',['class',243,'lazyLoad',1,'src',2],[],e,s,gg)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,246,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
var hG=_n('view')
_rz(z,hG,'class',247,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',248,e,s,gg)
var aL=_v()
_(cI,aL)
var tM=_oz(z,250,e,s,gg)
var eN=_gd(x[4],tM,e_,d_)
if(eN){
var bO=_1z(z,249,e,s,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[4],1,15670)
var oJ=_v()
_(cI,oJ)
if(_oz(z,251,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,252,e,s,gg)){lK.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,253,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(xC,hG)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["s-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':s-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['itemIndex',255,'templateName',1,'type',2],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',258,'class',1,'data-idx',2,'data-templateindex',3,'data-templatename',4],[],e,s,gg)
var oD=_mz(z,'view',['class',263,'style',1],[],e,s,gg)
var fE=_v()
_(oD,fE)
if(_oz(z,265,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,266,e,s,gg)){cF.wxVkey=1
var hG=_n('styled-text')
_rz(z,hG,'text',267,e,s,gg)
_(cF,hG)
}
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
_(xC,oD)
var oH=_n('view')
_rz(z,oH,'class',268,e,s,gg)
var cI=_v()
_(oH,cI)
if(_oz(z,269,e,s,gg)){cI.wxVkey=1
}
var tM=_n('view')
_rz(z,tM,'class',270,e,s,gg)
var eN=_v()
_(tM,eN)
if(_oz(z,271,e,s,gg)){eN.wxVkey=1
}
var bO=_v()
_(tM,bO)
if(_oz(z,272,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(tM,oP)
if(_oz(z,273,e,s,gg)){oP.wxVkey=1
}
eN.wxXCkey=1
bO.wxXCkey=1
oP.wxXCkey=1
_(oH,tM)
var oJ=_v()
_(oH,oJ)
if(_oz(z,274,e,s,gg)){oJ.wxVkey=1
var xQ=_n('view')
_rz(z,xQ,'class',275,e,s,gg)
var oR=_v()
_(xQ,oR)
if(_oz(z,276,e,s,gg)){oR.wxVkey=1
}
var fS=_v()
_(xQ,fS)
if(_oz(z,277,e,s,gg)){fS.wxVkey=1
}
oR.wxXCkey=1
fS.wxXCkey=1
_(oJ,xQ)
}
var lK=_v()
_(oH,lK)
if(_oz(z,278,e,s,gg)){lK.wxVkey=1
var cT=_v()
_(lK,cT)
var hU=function(cW,oV,oX,gg){
var aZ=_v()
_(oX,aZ)
if(_oz(z,283,cW,oV,gg)){aZ.wxVkey=1
}
aZ.wxXCkey=1
return oX
}
cT.wxXCkey=2
_2z(z,281,hU,e,s,gg,cT,'descriptionsItem','dIndex','index')
}
var aL=_v()
_(oH,aL)
if(_oz(z,284,e,s,gg)){aL.wxVkey=1
}
cI.wxXCkey=1
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(xC,oH)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["dynamic-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':dynamic-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['itemIndex',286,'templateName',1,'type',2],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',289,'class',1,'data-adsclickurl',2,'data-cate',3,'data-hasads',4,'data-id',5,'data-index',6,'data-movieid',7,'data-showtype',8],[],e,s,gg)
var fE=_n('view')
_rz(z,fE,'class',298,e,s,gg)
var hG=_mz(z,'image',['class',299,'lazyLoad',1,'src',2],[],e,s,gg)
_(fE,hG)
var cF=_v()
_(fE,cF)
if(_oz(z,302,e,s,gg)){cF.wxVkey=1
}
cF.wxXCkey=1
_(xC,fE)
var oD=_v()
_(xC,oD)
if(_oz(z,303,e,s,gg)){oD.wxVkey=1
}
oD.wxXCkey=1
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["a-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':a-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['itemIndex',305,'templateName',1,'type',2],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',308,'class',1,'data-templateindex',2,'data-templatename',3],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',312,e,s,gg)
var hG=_mz(z,'image',['class',313,'lazyLoad',1,'src',2],[],e,s,gg)
_(oD,hG)
var fE=_v()
_(oD,fE)
if(_oz(z,316,e,s,gg)){fE.wxVkey=1
}
var cF=_v()
_(oD,cF)
if(_oz(z,317,e,s,gg)){cF.wxVkey=1
var oH=_n('styled-text')
_rz(z,oH,'text',318,e,s,gg)
_(cF,oH)
}
fE.wxXCkey=1
cF.wxXCkey=1
cF.wxXCkey=3
_(xC,oD)
var cI=_n('view')
_rz(z,cI,'class',319,e,s,gg)
var oJ=_v()
_(cI,oJ)
if(_oz(z,320,e,s,gg)){oJ.wxVkey=1
var eN=_n('view')
_rz(z,eN,'class',321,e,s,gg)
var xQ=_v()
_(eN,xQ)
var oR=_oz(z,323,e,s,gg)
var fS=_gd(x[4],oR,e_,d_)
if(fS){
var cT=_1z(z,322,e,s,gg) || {}
var cur_globalf=gg.f
xQ.wxXCkey=3
fS(cT,cT,xQ,gg)
gg.f=cur_globalf
}
else _w(oR,x[4],1,20809)
var bO=_v()
_(eN,bO)
if(_oz(z,324,e,s,gg)){bO.wxVkey=1
}
var oP=_v()
_(eN,oP)
if(_oz(z,325,e,s,gg)){oP.wxVkey=1
}
bO.wxXCkey=1
oP.wxXCkey=1
_(oJ,eN)
}
var hU=_n('view')
_rz(z,hU,'class',326,e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,327,e,s,gg)){oV.wxVkey=1
}
var cW=_v()
_(hU,cW)
if(_oz(z,328,e,s,gg)){cW.wxVkey=1
}
oV.wxXCkey=1
cW.wxXCkey=1
_(cI,hU)
var lK=_v()
_(cI,lK)
if(_oz(z,329,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,330,e,s,gg)){aL.wxVkey=1
var oX=_v()
_(aL,oX)
var lY=function(t1,aZ,e2,gg){
var o4=_v()
_(e2,o4)
if(_oz(z,335,t1,aZ,gg)){o4.wxVkey=1
}
o4.wxXCkey=1
return e2
}
oX.wxXCkey=2
_2z(z,333,lY,e,s,gg,oX,'descriptionsItem','dIndex','index')
}
var tM=_v()
_(cI,tM)
if(_oz(z,336,e,s,gg)){tM.wxVkey=1
var x5=_v()
_(tM,x5)
var o6=function(c8,f7,h9,gg){
var cAB=_mz(z,'component-img',['class',340,'height',1,'src',2,'width',3],[],c8,f7,gg)
_(h9,cAB)
return h9
}
x5.wxXCkey=4
_2z(z,338,o6,e,s,gg,x5,'abstractsItem','index','index')
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
tM.wxXCkey=1
tM.wxXCkey=3
_(xC,cI)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["b-tpl"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':b-tpl'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['itemIndex',345,'templateName',1,'type',2],[],e,s,gg)
var xC=_mz(z,'view',['bindtap',348,'class',1,'data-templateindex',2,'data-templatename',3],[],e,s,gg)
var oD=_n('view')
_rz(z,oD,'class',352,e,s,gg)
var cF=_mz(z,'image',['class',353,'lazyLoad',1,'src',2],[],e,s,gg)
_(oD,cF)
var fE=_v()
_(oD,fE)
if(_oz(z,356,e,s,gg)){fE.wxVkey=1
}
fE.wxXCkey=1
_(xC,oD)
var hG=_n('view')
_rz(z,hG,'class',357,e,s,gg)
var cI=_n('view')
_rz(z,cI,'class',358,e,s,gg)
var tM=_v()
_(cI,tM)
var eN=_oz(z,360,e,s,gg)
var bO=_gd(x[4],eN,e_,d_)
if(bO){
var oP=_1z(z,359,e,s,gg) || {}
var cur_globalf=gg.f
tM.wxXCkey=3
bO(oP,oP,tM,gg)
gg.f=cur_globalf
}
else _w(eN,x[4],1,23176)
var oJ=_v()
_(cI,oJ)
if(_oz(z,361,e,s,gg)){oJ.wxVkey=1
}
var lK=_v()
_(cI,lK)
if(_oz(z,362,e,s,gg)){lK.wxVkey=1
}
var aL=_v()
_(cI,aL)
if(_oz(z,363,e,s,gg)){aL.wxVkey=1
}
oJ.wxXCkey=1
lK.wxXCkey=1
aL.wxXCkey=1
_(hG,cI)
var oH=_v()
_(hG,oH)
if(_oz(z,364,e,s,gg)){oH.wxVkey=1
}
oH.wxXCkey=1
_(xC,hG)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[4]]["waimai-card"]=function(e,s,r,gg){
var z=gz$gwx80_5()
var b=x[4]+':waimai-card'
r.wxVkey=b
gg.f=$gdc(f_["./search/tpls/search-result/search-result.wxml"],"",1)
if(p_[b]){_wl(b,x[4]);return}
p_[b]=true
try{
var oB=_mz(z,'observer',['templateName',366,'type',1],[],e,s,gg)
var xC=_mz(z,'component-img',['class',368,'height',1,'mode',2,'src',3,'width',4],[],e,s,gg)
_(oB,xC)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m4=function(e,s,r,gg){
var z=gz$gwx80_5()
var cF=e_[x[4]].i
_ai(cF,x[5],e_,x[4],1,1)
_ai(cF,x[6],e_,x[4],1,34)
cF.pop()
cF.pop()
return r
}
e_[x[4]]={f:m4,j:[],i:[],ti:[x[5],x[6]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||true)$gwx80();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/tpls/icon/icon.wxml'] = [$gwx80, './search/tpls/icon/icon.wxml'];else __wxAppCode__['search/tpls/icon/icon.wxml'] = $gwx80( './search/tpls/icon/icon.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['search/tpls/label/label.wxml'] = [$gwx80, './search/tpls/label/label.wxml'];else __wxAppCode__['search/tpls/label/label.wxml'] = $gwx80( './search/tpls/label/label.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['search/tpls/search-result/common.wxml'] = [$gwx80, './search/tpls/search-result/common.wxml'];else __wxAppCode__['search/tpls/search-result/common.wxml'] = $gwx80( './search/tpls/search-result/common.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['search/tpls/search-result/search-result-v6.wxml'] = [$gwx80, './search/tpls/search-result/search-result-v6.wxml'];else __wxAppCode__['search/tpls/search-result/search-result-v6.wxml'] = $gwx80( './search/tpls/search-result/search-result-v6.wxml' );
		if (__vd_version_info__.delayedGwx) __wxAppCode__['search/tpls/search-result/search-result.wxml'] = [$gwx80, './search/tpls/search-result/search-result.wxml'];else __wxAppCode__['search/tpls/search-result/search-result.wxml'] = $gwx80( './search/tpls/search-result/search-result.wxml' );
	;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/behaviors/behavior-os.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/defineProperty");Object.defineProperty(exports,"__esModule",{value:!0});var t=getApp();exports.default=Behavior({data:{iOS:{},Android:{}},methods:{getOsInfo:function(){var r=(t.globalData.sysInfo||"").system.split(" ");r[0]&&this.setData(e({},r[0],this.splitVersion(r[1])))},splitVersion:function(e){var t={};if(e){var r=e.split(".");t.major=Number(r[0])||0,t.minior=Number(r[1])||0,t.patch=Number(r[2])||0}return t}},created:function(){this.getOsInfo()}});
},{isPage:false,isComponent:false,currentFile:'search/behaviors/behavior-os.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/behaviors/buried-point.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/regeneratorRuntime"),e=require("../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/defineProperty"),i=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var n,s,o=i(require("../../npm/@analytics/wechat-sdk/lib/index.js")),c=i(require("../utils/constant")),m=require("../utils/index"),d=c.default.BURIED_POINT_KEY.searchResultV5,h=getApp();exports.default=Behavior({methods:{reportV5Pv:function(t,e){var a=this.data.options,i=a.search_source,n=a.entrance,s={custom:{channel_id:h.globalData.scene,keyword:t.q,cate_id:t.cateId||-1,searchkey:t.q||-999,abtest:r({},c.default.AB_CONSTANT.SEARCH_PAGE_RESULT_PV,"new"),source:null==i?8:i,entrance:n||1}};h.lxPvReport(c.default.BURIED_POINT_KEY.oldSearchResult.cid,s),e&&e.gathers&&0===e.gathers.length&&this.reportNoResultMv(e)},getCommonData:function(){var t=this.data.options,e=t.search_source,a=t.entrance;return{keyword:this.data.searchBarData.inputValue||"",search_key:this.data.searchBarData.inputValue||this.data.searchBarData.placeholder||"",entrance:a||1,source:null==e?8:Number(e),extra:{}}},reportCommonMc:function(t,e,i){var n=this.getCommonData(),s=a(a({},n),i),c=r({},t,a({bid:e},s));o.default.setTagWithCtx((0,m.getPageCtx)(),"group",c),o.default.moduleClick(e,s,{cid:t})},reportCommonMv:function(t,e,r){var i=this.getCommonData(),n=a(a({},i),r);o.default.moduleView(e,n,{cid:t})},observe:function(){var t=this;this.unobserve(),this.observer=this.createIntersectionObserver({observeAll:!0}),this.observer.relativeToViewport({bottom:0}).observe(".observe-container, .waterfall >>> .observe-container",(function(e){try{var a=e.dataset.type;t.hasReported(a,e)||t["report".concat(a,"Mv")]&&t["report".concat(a,"Mv")](e)}catch(t){console.warn(".observe-container",t)}})),this.tabObserver=this.createIntersectionObserver({observeAll:!0}),this.tabObserver.relativeToViewport({bottom:0}).observe(".tabs-container >>> .tab",(function(e){try{if(!t.hasReported("tab",e)){var a=e.dataset.index;t.reportNavbarMv(a)}}catch(t){console.warn(".tabs-container >>> .tab",t)}}))},unobserve:function(){this.observer&&(this.observer.disconnect(),this.observer=null,this.tabObserver.disconnect(),this.tabObserver=null)},hasReported:function(t,e){var a="".concat(t,"Reported"),r=e.dataset,i=r.gatherindex,n=r.templateindex,s=r.elementindex,o=this.findGatherAndItem(e.dataset),c=o.element,m=void 0===c?{}:c,d=o.item,h=void 0===d?{}:d;if("tab"===t){var u=this.data.tabsListV5,l=e.dataset.index;return!!u[l][a]||(this.data.tabsListV5[l][a]=!0,!1)}return Object.keys(m).length>0?!!m[a]||(this.data.resultListV5[i].items[n].elements[s][a]=!0,!1):!!h[a]||(this.data.resultListV5[i].items[n][a]=!0,!1)},checkDataReliability:function(){return this.data.resultListV5&&this.data.resultListV5.length>0},getNavbarData:function(t){var e=this.data,a=e.tabsListV5,r=e.currentIndexV5,i=a[t||r]||{};return{navbar_name:i.name,navbar_index:i.index,navbar_id:i.id,strategy_trace:i.strategy_trace,template_name:i.templateName||-999,current_trace:i.trace}},reportNavbarMv:function(t){var e=this.getNavbarData(t);this.reportCommonMv(d.cid,d.navbarMv,e)},reportNavbarMc:function(){var t=this.getNavbarData();this.reportCommonMc(d.cid,d.navbarMc,t)},findGatherAndItem:function(t){var e=t.gatherindex,a=t.templateindex,r=t.elementindex,i=this.data.resultListV5[e]||{},n=i.items&&i.items[a]||{};return{gather:i,item:n,element:n.elements&&n.elements[r]||{}}},getTitleData:function(t){var e=this.findGatherAndItem(t),a=e.gather,r=e.item;return{gather_id:a.id,gather_name:a.name,gather_index:a.index,strategy_trace:a.strategy_trace,template_name:r.templateName,item_type:r.type,item_trace:r.trace}},reportTitleMv:function(t){var e=this.getTitleData(t.dataset);this.reportCommonMv(d.cid,d.titleMv,e)},reportTitleMc:function(t){if(this.checkDataReliability()){var e=this.getTitleData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.titleMc,e)}},getAddressData:function(t){var e=this.findGatherAndItem(t),a=e.gather,r=e.item;return{gather_id:a.id,gather_name:a.name,gather_index:a.index,strategy_trace:a.strategy_trace,template_name:r.templateName,item_type:"address",item_trace:r.trace}},reportAddressMv:function(t){var e=this.getAddressData(t.dataset);this.reportCommonMv(d.cid,d.addressMv,e)},reportAddressMc:function(t){if(this.checkDataReliability()){var e=this.getAddressData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.addressMc,e)}},getMoreData:function(t){var e=t.elementindex,a=this.findGatherAndItem(t),r=a.gather,i=a.item,n={gather_id:r.id,gather_name:r.name,gather_index:r.index,item_type:i.type,item_trace:i.trace,element_trace:"-999",strategy_trace:r.strategy_trace,template_name:i.templateName};return void 0!==e&&(n.item_index=i.trace&&i.trace.item_index,n.item_id=i.id,n.item_id_system=i.trace&&i.trace.item_id_system,n.item_position=i.trace&&i.trace.item_position,n.element_type="many",n.element_trace=-999),999===e&&(n.element_trace={element_click_type:"jiaohu"}),n},reportMoreMv:function(t){var e=this.getMoreData(t.dataset);this.reportCommonMv(d.cid,d.moreMv,e)},reportMoreMc:function(t){try{var e=this.getMoreData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.moreMc,e)}catch(e){h.mtLogger.error({message:"Cannot read property 'items' of undefined",pageUrl:"/".concat(c.default.PAGES.result),extraInfo:{error:e,currentTarget:t.currentTarget,dataset:t.dataset,resultList:this.data.resultListV5&&this.data.resultListV5.length}})}},getItemData:function(t){var e=this.findGatherAndItem(t),a=e.gather,r=e.item,i=e.element,n=(a.strategy_trace||{}).version,s={gather_id:a.id,gather_name:a.name,gather_index:a.index,strategy_trace:a.strategy_trace,template_name:r.templateName,item_type:r.type,item_index:r.trace&&r.trace.item_index,item_id:r.id||r.wmPoiId,item_id_system:r.trace&&r.trace.item_id_system,item_position:r.trace&&r.trace.item_position,item_trace:r.trace,element_type:i.type||-999,element_index:i.index||i.trace&&i.trace.element_index||-999,element_id:i.id||-999,element_id_system:i.trace&&i.trace.element_id_system||-999,element_trace:i.trace||-999,is_ad:r.trace&&r.trace.is_ad,ad_request_id:r.trace&&r.trace.ad_request_id};return"sps"!==n&&(s.item_click_type=r.trace&&r.trace.item_click_type),s},reportItemMv:function(t){var e=this.getItemData(t.dataset);this.reportCommonMv(d.cid,d.itemMv,e)},reportItemMc:function(t){if(this.checkDataReliability()){var e=this.getItemData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.itemMc,e)}},getElementData:function(t){return this.getItemData(t)},reportElementMv:function(t){var e=this.getElementData(t.dataset);this.reportCommonMv(d.cid,d.elementMv,e)},reportElementMc:function(t){if(this.checkDataReliability()){var e=this.getElementData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.elementMc,e)}},getWaimaiRecommendData:function(t){var e=t.elementindex,a=this.findGatherAndItem(t),r=a.gather,i=a.item,n={gather_id:r.id,gather_name:r.name,gather_index:r.index,strategy_trace:r.strategy_trace,template_name:i.templateName,item_type:"waist_search_count",item_index:i.trace&&i.trace.item_index,item_position:i.trace&&i.trace.item_position,item_trace:i.trace,title:-999};if(void 0!==e){var s=i.elements[e];n.element_type="waist_search",n.element_index=s.trace&&s.trace.element_index,n.element_trace=s.trace,n.title=s.button_name}return n},reportRecommendItemMv:function(t){var e=this.getWaimaiRecommendData(t.dataset);this.reportCommonMv(d.cid,d.waimaiRecommendMv,e)},reportRecommendElementMv:function(t){var e=this.getWaimaiRecommendData(t.dataset);this.reportCommonMv(d.cid,d.waimaiRecommendMv,e)},reportWaimaiRecommendMc:function(t){var e=this.getWaimaiRecommendData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.waimaiRecommendMc,e)},getAladdinData:function(t){return this.getItemData(t)},reportAladdinMv:function(t){var e=this.getElementData(t.dataset);this.reportCommonMv(d.cid,d.bhyAladdinMv,e)},reportAladdinMc:function(t){if(this.checkDataReliability()){var e=this.getElementData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.abhyAladdinMc,e)}},getTipData:function(t){var e=this.findGatherAndItem(t),a=e.gather,r=e.item;return{gather_id:a.id,gather_name:a.name,gather_index:a.index,strategy_trace:a.strategy_trace,item_trace:r.trace,title:r.text?r.text:r.title&&r.title.text}},reportTipMv:function(t){var e=this.getTipData(t.dataset);this.reportCommonMv(d.cid,d.tipMv,e)},reportTipMc:function(t){var e=this.getTipData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.tipMc,e)},getPromoTagData:function(t){var e=this.getItemData(t),a=this.findGatherAndItem(t),r=a.element,i=void 0===r?{}:r,n=a.item,s=void 0===n?{}:n,o=(i.promotion||s.promotionInfo||{}).promoInfo,c=(void 0===o?{}:o).mrnData,m=void 0===c?{}:c,d={tag_count:m.promoNum||"",tags:m.usedPromos||[]};return Object.assign(d,e)},reportPromoTagMv:function(t){var e=this.getPromoTagData(t.dataset);this.reportCommonMv(d.cid,d.discountTagMv,e)},reportPromoTagMc:function(t){var e=this.getPromoTagData(t.currentTarget.dataset);this.reportCommonMc(d.cid,d.discountTagMc,e)},getNoResultData:(s=e(t().mark((function e(a){var i;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,(0,m.getCityInfo)();case 2:return i=t.sent,t.abrupt("return",{abtest:r({},c.default.AB_CONSTANT.SEARCH_PAGE_NO_RESULT_MV,"new"),trace:a.trace,searchkey:a.trace.search_key,cate_id:c.default.DEFAULT_VALUES.cateId,city:i.name});case 4:case"end":return t.stop()}}),e)}))),function(t){return s.apply(this,arguments)}),reportNoResultMv:(n=e(t().mark((function e(a){var r;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:return t.next=2,this.getNoResultData(a);case 2:r=t.sent,this.reportCommonMv(d.cid,d.noResultMv,r);case 4:case"end":return t.stop()}}),e,this)}))),function(t){return n.apply(this,arguments)}),getNoResultDataV6:function(t){var e=this.findGatherAndItem(t).gather;return{abtest:r({},c.default.AB_CONSTANT.SEARCH_PAGE_NO_RESULT_MV,"new"),trace:e.strategy_trace,searchkey:e.strategy_trace&&e.strategy_trace.search_key||"",cate_id:c.default.DEFAULT_VALUES.cateId}},reportNoResultV6Mv:function(t){var e=this.getNoResultDataV6(t.dataset);this.reportCommonMv(d.cid,d.noResultMv,e)}}});
},{isPage:false,isComponent:false,currentFile:'search/behaviors/buried-point.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/behaviors/performance-horn.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../utils/index"),t=require("../utils/constant");exports.default=Behavior({data:{isDegraded:!1},methods:{fetchHornData:function(){var a=this;(0,e.fetchHornData)(t.HORN_KEY.resultPagePerformance,{}).then((function(e){var t=e.isDegraded,r=void 0!==t&&t;a.setData({isDegraded:r})}))}},lifetimes:{created:function(){this.fetchHornData()}}});
},{isPage:false,isComponent:false,currentFile:'search/behaviors/performance-horn.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/behaviors/promotion-toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../@babel/runtime/helpers/objectSpread2"),e=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var o=e(require("../../npm/@analytics/wechat-sdk/lib/index.js")),a=e(require("../utils/constant")).default.BURIED_POINT_KEY.searchResultV5;exports.default=Behavior({data:{showToast:!1,data:{}},methods:{onTapPromotionTag:function(t){var e=this.findGatherAndItem(t.currentTarget.dataset),o=e.item,a=void 0===o?{}:o,r=e.element,i=((void 0===r?{}:r).promotion||a.promotionInfo||{}).promoInfo,s=(void 0===i?{}:i).mrnData,n=void 0===s?{}:s;this.setData({showToast:!0,data:n}),this.reportPromoTagMc(t),this.reportToastMv(t)},onHideToast:function(){this.setData({showToast:!1})},reportToastMv:function(e){var r=this.findGatherAndItem(e.currentTarget.dataset),i=r.gather,s=void 0===i?{}:i,n=r.item,d=void 0===n?{}:n,u=r.element,m=void 0===u?{}:u,c=this.getCommonData(),p=(m.promotion||d.promotionInfo||{}).promoInfo,h=(void 0===p?{}:p).mrnData,v=void 0===h?{}:h,l=t(t({},c),{item_trace:m.trace?m.trace:d.trace,strategy_trace:s.strategy_trace,tag_count:v.promoNum||"",tags:v.usedPromos||[]});o.default.moduleView(a.discountPopupMv,l,{cid:a.cid})}}});
},{isPage:false,isComponent:false,currentFile:'search/behaviors/promotion-toast.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/components/component-search-result/behaviors/buried-point.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../../@babel/runtime/helpers/defineProperty"),a=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var s=a(require("../../../../npm/@analytics/wechat-sdk/lib/index.js")),i=require("../../../utils/constant"),r=a(require("../../../utils/event")),n=require("../../../utils/index"),o=i.BURIED_POINT_KEY.oldSearchResult,u=getApp(),d=["Item","Element","WaimaiCard","NoResult"];exports.default=Behavior({methods:{subscribeMv:function(){var e=this;d.forEach((function(t){r.default.onResultExposed(t,e["report".concat(t,"Mv")],e)}))},unSubscribeMv:function(){d.forEach((function(e){r.default.offResultExposed(e)}))},reportPv:function(){var e={custom:{channel_id:u.globalData.scene,abtest:t({},i.AB_CONSTANT.SEARCH_PAGE_RESULT_PV,"new")}};e.custom=Object.assign(e.custom,this.getCommonData()),u.lxPvReport(i.BURIED_POINT_KEY.oldSearchResult.cid,e)},getCommonData:function(){var e=this.data,t=e.searchBarData,a=e.keyword,s=this.data.options,r=s.cateId,n=s.search_source,o=s.entrance;return{keyword:a,searchkey:this.searchkey||t.inputValue,cate_id:r||i.DEFAULT_VALUES.cateId,source:null==n?8:Number(n),entrance:o||1}},reportCommonMc:function(a,i,r){var o=this.getCommonData(),u=e(e({},o),r),d=t({},a,e({bid:i},u));s.default.setTagWithCtx((0,n.getPageCtx)(),"group",d),s.default.moduleClick(i,u,{cid:a})},reportCommonMv:function(t,a,i){var r=this.getCommonData(),n=e(e({},r),i);s.default.moduleView(a,n,{cid:t})},getItemElement:function(e){var t,a=e.templateindex,s=e.elementindex,i=e.templatename,r={};return t="itemP"===i&&this.data.waimaiResult.length>0?this.data.waimaiResult&&this.data.waimaiResult[a]||{}:"foodTemp"===i&&this.data.recommendResult.length>0?this.data.recommendResult&&this.data.recommendResult[a]||{}:this.data.resultList&&this.data.resultList[a]||{},s>-1&&(r=t.subAbstracts&&t.subAbstracts[s]||t.abstracts&&t.abstracts[s]||t.deals&&t.deals[s]||{}),{item:t,element:r}},getItemData:function(e){var a=e.templateindex,s=e.elementindex,r=this.data.filterData,n=this.getItemElement(e),o=n.item,u=n.element,d={city:this.cityInfo.name,sort_type:r[2].name,abtest:t({},i.AB_CONSTANT.SEARCH_PAGE_ITEM_MV,"new"),index:a,poi_id:o.business&&o.business.id||o.id,showtype:o.business&&o.business.showType||o.showType,type:o.business&&"true"===o.business.hasAds||"true"===o.hasAds?"广告":"",ad_request_id:o.business&&o.business.trace&&o.business.trace.ad_request_id||-999,item_trace:o.business&&o.business.trace||{}};if(s>-1){var c=u.dealId||u.id;d=Object.assign(d,{element_trace:o.business&&o.business.dealBusiness&&o.business.dealBusiness[c]&&o.business.dealBusiness[c].trace||{},deal_id:u.dealId||u.id||-999})}return d},getWaimaiCardData:function(){return{abtest:t({},i.AB_CONSTANT.SEARCH_PAGE_WAIMAICARD_MV,"new"),trace:this.waiMaiCard.trace,index:this.waiMaiCard.index}},getNoResultData:function(){var e=this.cityInfo;return{abtest:t({},i.AB_CONSTANT.SEARCH_PAGE_NO_RESULT_MV,"new"),trace:this.wholeDataTrace,city:e.name}},reportItemMv:function(e){var t=this.getItemData(e.dataset);this.reportCommonMv(o.cid,o.itemMV,t)},reportItemMc:function(e,a){var s=this.getItemData(e.currentTarget.dataset);s.abtest=t({},i.AB_CONSTANT.SEARCH_PAGE_ITEM_MC,"new"),s.wx_url=a,this.reportCommonMc(o.cid,o.itemMC,s)},reportElementMv:function(e){var t=this.getItemData(e.dataset);this.reportCommonMv(o.cid,o.itemMV,t)},reportElementMc:function(e){var a=this.getItemData(e.currentTarget.dataset);a.abtest=t({},i.AB_CONSTANT.SEARCH_PAGE_ITEM_MC,"new"),this.reportCommonMc(o.cid,o.itemMC,a)},reportWaimaiCardMv:function(){var e=this.getWaimaiCardData();this.reportCommonMv(o.cid,o.waimaiMV,e)},reportWaimaiCardMc:function(){var e=this.getWaimaiCardData();this.reportCommonMc(o.cid,o.waimaiMC,e)},reportNoResultMv:function(e){var t=this.getNoResultData(e.dataset);this.reportCommonMv(o.cid,o.noResultMV,t)}}});
},{isPage:false,isComponent:false,currentFile:'search/components/component-search-result/behaviors/buried-point.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/components/component-search-result/behaviors/filter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../../@babel/runtime/helpers/Objectvalues");var t=require("../../../../@babel/runtime/helpers/objectSpread2"),e=require("../../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),i=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var s=i(require("../../../utils/index")),r=i(require("../../../utils/api")),l=require("../../../utils/constant"),c=getApp();exports.default=Behavior({methods:{showFilter:function(t){var e=t.detail;switch(e.key){case"cateId":this.setData({filterList:this.cateData});break;case"areaId":this.setData({filterList:this.areaData});break;case"sort":this.setData({filterList:this.sortData});break;case"filterFood":this.setData({filterList:this.foodFilterData});break;case"filterHotel":this.setData({filterList:this.hotelFilterData})}this.setData({filterSelected:e.key})},hideFilter:function(){this.setData({filterSelected:"",filterList:{}})},selectFilter:function(t){var e,a=t.detail||t,i=a.path,r=a.key,l=a.name,h=a.val,n=this.data.filterData,d=this.data.distance;"cateId"===r&&i&&1==i[0]?(this.resetFilter(),n=this.data.filterData,d=this.data.distance,n.push({name:"筛选",key:"filterFood",value:"",path:"default",isAdvancedFilter:!0}),this.initAdvancedFilterData(),this.data.hasHotelTimeFilter=!1,this.setData({hasHotelTimeFilter:this.data.hasHotelTimeFilter})):"cateId"===r&&i&&20==i[0]?(this.resetFilter(),n=this.data.filterData,d=this.data.distance,n.push({name:"筛选",key:"filterHotel",value:"",path:"default",isAdvancedFilter:!0}),this.data.checkInTime=c.globalData.checkInTime,this.data.checkOutTime=c.globalData.checkOutTime,this.data.hasHotelTimeFilter=!0,this.setData({checkInTime:this.data.checkInTime,checkOutTime:this.data.checkOutTime,checkInStr:s.default.formatTimestamp(this.data.checkInTime),checkOutStr:s.default.formatTimestamp(this.data.checkOutTime),checkDays:s.default.computerDays(this.data.checkInTime,this.data.checkOutTime),hasHotelTimeFilter:this.data.hasHotelTimeFilter}),this.initAdvancedFilterData()):"cateId"===r&&1!=i[0]&&20!=i[0]&&(this.resetFilter(),n=this.data.filterData,d=this.data.distance,this.initAdvancedFilterData(),this.data.hasHotelTimeFilter=!1,this.setData({hasHotelTimeFilter:this.data.hasHotelTimeFilter})),"string"==typeof h&&"$"===h[0]?(d=h.substring(1),e=-1):(d=0,e=h);var u=(n||[]).map((function(t){return t.key===r?Object.assign({},t,{path:i.join(","),name:l,value:e}):t}));this.setData({filterSelected:"",filterList:{},filterData:u,distance:d},(function(){}))},initAdvancedFilterData:function(){this.setData({advancedQuery:{hasValue:!1,query:{poi_attr_20043:"$wxapp_null",poi_attr_20033:"$wxapp_null",deal_attr_25:"$wxapp_null",attr_28:"$wxapp_null",attr_55:"$wxapp_null",attr_27:"$wxapp_null",cateId:"$wxapp_null"}}})},resetFilter:function(t){this.data.filterData=e(l.FILTER_DATA.defaultFilterData),this.data.distance=0,this.data.hasHotelTimeFilter=!1,this.setData({hasHotelTimeFilter:this.data.hasHotelTimeFilter,filterSelected:"",filterList:{},filterData:this.data.filterData,distance:this.data.distance},(function(){t&&t()}))},_filterHasData:function(e,a){var i=this;return a?e&&t(t({},e),{},{count:!e.noCount&&a[e.id],children:e.children&&e.children.filter((function(t){return a[t.id]||t.always})).map((function(t){return i._filterHasData(t,a)}))}):e},updateHotelCheckTime:function(){var t=c.globalData.checkInTime,e=c.globalData.checkOutTime,a=this.data,i=a.checkInTime,r=a.checkOutTime;t===i&&e===r||(this.data.checkInTime=t,this.data.checkOutTime=e,this.setData({checkInTime:this.data.checkInTime,checkOutTime:this.data.checkOutTime,checkInStr:s.default.formatTimestamp(this.data.checkInTime),checkOutStr:s.default.formatTimestamp(this.data.checkOutTime),checkDays:s.default.computerDays(this.data.checkInTime,this.data.checkOutTime)}),this.getSearchResultByFilter(this.data.keyword))},changeMoiveTimestate:function(t){for(var e=(t||{detail:{}}).detail,a=this.data.moiveTimeArray,i=e.value,s=0;s<a.length;s++)a[s]&&a[s].value===i?a[s].isSelected=!a[s].isSelected:a[s].isSelected=!1;this.setData({moiveTimeArray:a})},changeIntentTagState:function(t){for(var e=(t||{detail:{}}).detail,a=this.data.intentTags,i=e.word,s=0;s<a.length;s++)a[s]&&a[s].word===i?a[s].isSelected=!a[s].isSelected:a[s].isSelected=!1;this.setData({intentTags:a})},setAdvancedQuery:function(t){var e=(t||{detail:{}}).detail,a=this.data.advancedQuery,i=void 0===a?{query:{}}:a;i.query[e.key]=e.id,i.hasValue=!1;for(var s=Object.values(i.query),r=0;r<s.length;r++)if("$wxapp_null"!==s[r]){i.hasValue=!0;break}this.setData({advancedQuery:i})},getSearchResultByFilter:function(t){var e=this,i=this,s=t.detail||t;console.log("getSearchResultByFilter",s);var c={},h=i.data,n=h.hasHotelTimeFilter,d=h.advancedQuery,u=h.keyword,o=i.data,m=o.intentTags,f=o.hasIntentTags;if(c.q=s.query||u,c.requestType=s.requesttype||"filter","filter"===c.requestType&&(m=[],f=!1),"unClickTips"===c.requestType&&(c.q=u),s.value&&(c.movieDate=s.value),c.cityId=this.cityInfo.id,i.data.filterData.forEach((function(t){"filterFood"!==t.key&&"filterHotel"!==t.key&&(c[t.key]=t.value)})),n){var T=i.data,p=T.checkInTime,k=T.checkOutTime;c.hotelTimeCond="".concat(Math.round(p/1e3),",").concat(Math.round(k/1e3))}i.data.distance&&(c.distance=i.data.distance);var y=c;if(d&&d.hasValue&&d.query){var D={};Object.keys(d.query).forEach((function(t){"$wxapp_null"!==d.query[t]&&(D[t]=d.query[t])})),y=Object.assign(c,D)}i.setData({queryPramas:y}),a.showNavigationBarLoading(),console.log("newQueryData-------\x3e",y),r.default.requestSearchResult(y).then((function(t){i.checkWaiMaiCard(t),a.hideNavigationBarLoading(),i.searchkey=t.queryCorrector&&t.queryCorrector.correctedQuery,e.addPayTag(t.recommendResult),e.offset=0,i.metricsSetData({resultList:t.searchResult,waimaiResult:t&&t.waimaiResult||[],showResult:!1,titleInfo:t&&t.titleInfo||{},recommendResult:t.recommendResult,isResultPage:!0,scrollTopValue:0,isFilterNoresult:!(t.searchResult&&t.searchResult.length),moreSearchListData:i.dealWithmoreSearchListData(t.searchResult),intentTags:m,hasIntentTags:f},(function(){e.setData({showResult:!0})}),{key:l.METRICS_KEY.SEARCH_RESULT.get_result_by_filter}),i.setResultWrapperPaddingTop(),a.hideToast()})).catch((function(t){console.error("requestSearchResult error==>",t)}))}}});
},{isPage:false,isComponent:false,currentFile:'search/components/component-search-result/behaviors/filter.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/mtpt-async-entry.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";module.exports={};
},{isPage:false,isComponent:false,currentFile:'search/mtpt-async-entry.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/npm/jump/dist/main.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../../@babel/runtime/helpers/typeof"),t=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").wx;!function(e,t){for(var r in t)e[r]=t[r]}(exports,function(t){var r={};function n(e){if(r[e])return r[e].exports;var o=r[e]={i:e,l:!1,exports:{}};return t[e].call(o.exports,o,o.exports,n),o.l=!0,o.exports}return n.m=t,n.c=r,n.d=function(e,t,r){n.o(e,t)||Object.defineProperty(e,t,{enumerable:!0,get:r})},n.r=function(e){"undefined"!=typeof Symbol&&Symbol.toStringTag&&Object.defineProperty(e,Symbol.toStringTag,{value:"Module"}),Object.defineProperty(e,"__esModule",{value:!0})},n.t=function(t,r){if(1&r&&(t=n(t)),8&r)return t;if(4&r&&"object"==e(t)&&t&&t.__esModule)return t;var o=Object.create(null);if(n.r(o),Object.defineProperty(o,"default",{enumerable:!0,value:t}),2&r&&"string"!=typeof t)for(var u in t)n.d(o,u,function(e){return t[e]}.bind(null,u));return o},n.n=function(e){var t=e&&e.__esModule?function(){return e.default}:function(){return e};return n.d(t,"a",t),t},n.o=function(e,t){return Object.prototype.hasOwnProperty.call(e,t)},n.p="",n(n.s=2)}([function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0}),t.getProcessedUrl=t.getDzspuScheme=t.getScheme=t.customHandler=void 0;var n=r(1);t.customHandler=function(e,r){var n=e||{},o=n.showType,u=n.jumpUrl,a=(0,t.getScheme)(e,r);return o&&a?(0,t.getProcessedUrl)(a,e):u||""},t.getScheme=function(e,r){var n=e||{},o=n.showType,u=n.spuId,a=n.spuType,i=n.jumpUrl,c=r.hasOwnProperty(o)?r[o]:r.dz;if(!c)return"";var s=c&&c.poi?c.poi:i;if(u){if("string"!=typeof c.spu&&c.spu){if(a&&c.spu.hasOwnProperty(a)){var l=c.spu[a];return"string"==typeof l?l:(0,t.getDzspuScheme)(l,i)}return c.spu.default||""}return c.spu||s}return s},t.getDzspuScheme=function(e,t){if(!t||"string"!=typeof t)return"";var r=(0,n.parseQueryString)(t);return r.hasOwnProperty("sputypeofurl")&&e?e[r.sputypeofurl]||e.default||"":e&&e.default||""},t.getProcessedUrl=function(e,t){return e.replace(/<<([A-Z_]+)>>/g,(function(e,r){for(var o in t)if(o.toUpperCase()===r)return"string"==typeof t[o]?t[o]:(0,n.safelyStringfy)(t[o]);return""}))}},function(t,r){Object.defineProperty(r,"__esModule",{value:!0}),r.mapBusiness=r.businessMap=r.safelyStringfy=r.parseQueryString=r.decodeURIComponentSafely=void 0,r.decodeURIComponentSafely=function(e){try{return decodeURIComponent(e)}catch(t){return e}},r.parseQueryString=function(e){var t={};if(!e||"string"!=typeof e)return{};for(var n=e.split("?"),o=null,u=null,a=null,i=1;i<n.length;i++)for(var c=n[i].split("&"),s=0;s<c.length;s++)(o=c[s].split("="))[0]&&(u=o[0],a=void 0!==o[1]?(0,r.decodeURIComponentSafely)(o[1]):"",t[u]=a,-1!==a.indexOf("?")&&(t=Object.assign(t,(0,r.parseQueryString)(a))));return t},r.safelyStringfy=function(t){var r=e(t);return"object"===r?JSON.stringify(t):"function"===r?String(t):""+t},r.businessMap={1:"supermarket",2:"waimai",3:"maicai",4:"youxuan",5:"mall",6:"food",7:"dz",8:"hotel",9:"travel",10:"medicine"},r.mapBusiness=function(e){return r.businessMap[String(e.showType)]&&(e.showType=r.businessMap[String(e.showType)]),e}},function(e,t,r){var n=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0}),t.createUrlAdaptor=void 0;var o=n(r(3));t.createUrlAdaptor=function(e,t){return o.default.instance||(o.default.instance=new o.default(e,t)),o.default.instance}},function(r,n,o){var u=this&&this.__awaiter||function(e,t,r,n){return new(r||(r=Promise))((function(o,u){function a(e){try{c(n.next(e))}catch(e){u(e)}}function i(e){try{c(n.throw(e))}catch(e){u(e)}}function c(e){var t;e.done?o(e.value):(t=e.value,t instanceof r?t:new r((function(e){e(t)}))).then(a,i)}c((n=n.apply(e,t||[])).next())}))},a=this&&this.__generator||function(e,t){var r,n,o,u,a={label:0,sent:function(){if(1&o[0])throw o[1];return o[1]},trys:[],ops:[]};return u={next:i(0),throw:i(1),return:i(2)},"function"==typeof Symbol&&(u[Symbol.iterator]=function(){return this}),u;function i(u){return function(i){return function(u){if(r)throw new TypeError("Generator is already executing.");for(;a;)try{if(r=1,n&&(o=2&u[0]?n.return:u[0]?n.throw||((o=n.return)&&o.call(n),0):n.next)&&!(o=o.call(n,u[1])).done)return o;switch(n=0,o&&(u=[2&u[0],o.value]),u[0]){case 0:case 1:o=u;break;case 4:return a.label++,{value:u[1],done:!1};case 5:a.label++,n=u[1],u=[0];continue;case 7:u=a.ops.pop(),a.trys.pop();continue;default:if(!((o=(o=a.trys).length>0&&o[o.length-1])||6!==u[0]&&2!==u[0])){a=0;continue}if(3===u[0]&&(!o||u[1]>o[0]&&u[1]<o[3])){a.label=u[1];break}if(6===u[0]&&a.label<o[1]){a.label=o[1],o=u;break}if(o&&a.label<o[2]){a.label=o[2],a.ops.push(u);break}o[2]&&a.ops.pop(),a.trys.pop();continue}u=t.call(e,a)}catch(e){u=[6,e],n=0}finally{r=o=0}if(5&u[0])throw u[1];return{value:u[0]?u[1]:void 0,done:!0}}([u,i])}}},i=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(n,"__esModule",{value:!0});var c=i(o(4)),s=o(1),l=function(){function r(e,t){this.client=e,this.scheme={},this.version=t||"1.0.0"}return r.prototype.useScheme=function(t){"object"==e(t)?this.scheme=t:this.fetch()},r.prototype.setClient=function(e){e&&(this.client=e)},r.prototype.raptorReportApi=function(e,t,r,n){var o,u=getApp&&getApp().owl;if(u){var a={name:"/search/".concat(this.client,"_jump_scheme_config"),networkCode:e,statusCode:t,responseTime:r,content:n};null===(o=null==u?void 0:u.resource)||void 0===o||o.addApi(a)}},r.prototype.getHornInstance=function(){var e;return getApp&&getApp().HornLite?e=getApp().HornLite:(console.warn("运行环境中没有Horn实例，需先注入"),e={}),e},r.prototype.checkVersion=function(){var e="__horn_mp__::".concat(this.client,"_jump_scheme_config"),r="";if(t&&t.getStorageSync)try{r=t.getStorageSync("search_horn_mp_version")||""}catch(e){console.warn(e)}if(this.version!==r){console.log("版本更新，清除Horn缓存");try{t&&t.removeStorageSync(e),t&&t.setStorageSync("search_horn_mp_version",this.version)}catch(e){console.warn(e)}}},r.prototype.fetch=function(e){var t=this;void 0===e&&(e={});var r=this.getHornInstance(),n="".concat(this.client,"_jump_scheme_config");this.checkVersion();var o=Date.now();return r.fetch&&r.fetch(n,e).then((function(e){t.scheme=e&&e.scheme||{},t.raptorReportApi(200,0,Date.now()-o),console.log("Horn配置*".concat(n,"*请求成功："),t.scheme)})).catch((function(e){t.raptorReportApi(500,-1,Date.now()-o,e),console.error("Horn配置*".concat(n,"*请求失败："),e)}))},r.prototype.getUrl=function(e){return u(this,void 0,void 0,(function(){var t,r;return a(this,(function(n){switch(n.label){case 0:if(0!==Object.keys(this.scheme).length)return[3,4];n.label=1;case 1:return n.trys.push([1,3,,4]),[4,this.fetch()];case 2:return n.sent(),[3,4];case 3:return t=n.sent(),console.error(t),[3,4];case 4:return(0,s.mapBusiness)(e),r=(e||{}).showType,c.default[r]?[2,c.default[r](e,this.scheme,this.client)]:[2,c.default.default(e,this.scheme,this.client)]}}))}))},r}();n.default=l},function(e,t,r){var n=this&&this.__importDefault||function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(t,"__esModule",{value:!0});var o=n(r(5)),u=n(r(6)),a=n(r(7)),i=n(r(8)),c=n(r(9)),s=n(r(10)),l=n(r(11)),f=n(r(12)),p=n(r(13)),d=n(r(14)),h={food:u.default,mall:a.default,hotel:i.default,cinema:c.default,travel:s.default,waimai:l.default,maicai:f.default,youxuan:p.default,supermarket:d.default,default:o.default};t.default=h},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0);t.default=function(e,t,r){return(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0);t.default=function(e,t,r){return(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0),o=r(1);t.default=function(e,t,r){switch(r){case"wx":var u=(0,o.parseQueryString)(e.jumpUrl||"");u.targetPath&&(e.targetPath=u.targetPath)}return(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0),o=r(1);t.default=function(e,t,r){var u,a=(0,o.parseQueryString)(e.jumpUrl||"");try{u=JSON.parse(a.propagateData).contentTransparent}catch(e){u=a.propagateData||""}return e.propagateData=u,(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0);t.default=function(e,t,r){return(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0);t.default=function(e,t,r){return(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0);t.default=function(e,t,r){return(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0);t.default=function(e,t,r){return(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0),o=r(1);t.default=function(e,t,r){switch(r){case"wx":var u=(0,o.parseQueryString)(e.jumpUrl||"");u.targetPath&&(e.targetPath=u.targetPath)}return(0,n.customHandler)(e,t,r)}},function(e,t,r){Object.defineProperty(t,"__esModule",{value:!0});var n=r(0);t.default=function(e,t,r){return(0,n.customHandler)(e,t,r)}}]));
},{isPage:false,isComponent:false,currentFile:'search/npm/jump/dist/main.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/pages/search/behaviors/search-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1});Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../../utils/index"),t=require("../../../utils/preload"),r=require("../../../utils/constant.js"),s=require("../../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),o=getApp();exports.default=Behavior({methods:{onKeyInput:function(a){a.detail.value?this.setData({"searchBarData.inputValue":a.detail.value}):this.handleInputBack()},onSearchBarConfirm:function(){var a=this;this.extraData.sugListCom=this.selectComponent("#sug-list"),this.extraData.sugListCom&&this.extraData.sugListCom.reportSugListMV(),(0,e.setHistorySearchList)({query:this.data.searchBarData.inputValue,icon:"",poiid:"",showtype:"",cate:this.data.options.cateId||r.DEFAULT_VALUES.cateId,type:"default"}),this.setData({source:0},(function(){(0,t.toSearchAndFetchData)({APP:o,routeType:"redirectTo",path:"/".concat(r.PAGES.result,"?q=").concat(a.data.searchBarData.inputValue,"&search_source=").concat(a.data.source),options:a.data.options,keyword:a.data.searchBarData.inputValue},{pageName:r.PAGES.result,searchType:r.PERF_REPORT_CUSTOM_KEY.NAVIGATE.on_search_bar_confirm})}))},onSearchBarFocused:function(a){var t=(a.detail||{}).keybordHeight,o=void 0===t?0:t;this.setData({"searchBarData.focus":!0}),(0,e.isLoginOnPhone)()&&(o>0?s.perf.add(r.PERF_REPORT_CUSTOM_KEY.KEYBOARD_EVOKE,{value:100,success:1,pageName:r.PAGES.result}):s.perf.add(r.PERF_REPORT_CUSTOM_KEY.KEYBOARD_EVOKE,{value:100,success:0,pageName:r.PAGES.result}))},onDelInputTap:function(){this.extraData.unloadSource="delInput",this.handleInputBack()},handleInputBack:function(){var e=getCurrentPages();o.globalData.SEARCH_FOCUS=!0,e&&1===e.length||e&&e.length>1&&e[e.length-2]&&e[e.length-2].route!==r.PAGES.before?a.redirectTo({url:"/".concat(r.PAGES.before)}):(o.globalData.SEARCH_INPUTVALUE="",a.navigateBack({delta:1}))},onNavBackIconTap:function(){this.extraData.unloadSource="navBackIcon";var e=getCurrentPages();if(e&&1===e.length)a.redirectTo({url:r.HOME_PAGE_PATH});else{var t=e[e.length-2]&&e[e.length-2].route,s=this.data,i=s.options,n=s.searchBarData;"sug"===i.page_source&&t===r.PAGES.before&&(n.focus?o.globalData.SEARCH_INPUTVALUE="":o.globalData.SEARCH_INPUTVALUE=n.inputValue),this.tryClearWaimaiPosCache(),a.navigateBack({delta:1})}},tryClearWaimaiPosCache:function(){var a=getCurrentPages(),t=a[a.length-2]&&a[a.length-2].route;(!t||t!==r.PAGES.before&&t!==r.PAGES.result)&&(0,e.clearWaimaiPosCache)()}}});
},{isPage:false,isComponent:false,currentFile:'search/pages/search/behaviors/search-bar.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/utils/api.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../@babel/runtime/helpers/Arrayincludes");var e=require("../../@babel/runtime/helpers/objectSpread2"),t=require("../../@babel/runtime/helpers/slicedToArray"),a=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),r=Object.create?function(e,t,a,r){void 0===r&&(r=a),Object.defineProperty(e,r,{enumerable:!0,get:function(){return t[a]}})}:function(e,t,a,r){void 0===r&&(r=a),e[r]=t[a]},i=Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t},n=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)"default"!==a&&Object.prototype.hasOwnProperty.call(e,a)&&r(t,e,a);return i(t,e),t},o=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var s=o(require("./constant")),c=require("./constant"),l=n(require("./index")),u=require("../../npm/@mtfe/mt-weapp-api/dist/index.js"),d=require("../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),f=require("./login"),p=getApp(),m=["成人体验","体验成人","成人娃娃体验","硅胶娃娃馆"],g={request:u.request,requestSearchResult:function(){var r=this,i=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(n,o){Promise.all([(0,l.getCitiesInfo)(),(0,f.getAuthInfo)()]).then((function(f){var m,g=t(f,2),h=g[0],I=g[1],y=h.localCityInfo,b=void 0===y?{}:y,v=h.offsiteCityInfo,S=void 0===v?{}:v,T="https://apimobile.meituan.com",E=Object.assign({cateId:i.cateId||-1,sort:"defaults",userid:I.userId||-1,token:I.token||"",uuid:I.uuid||"",openId:I.openId||"",offset:0,limit:i.limit||s.default.LIMIT_NUM,cityId:S.id||1,mypos:i.mypos||"".concat(b.lat||-1,",").concat(b.lng||-1),version_name:"11.6.200",supportDisplayTemplates:"itemA,itemB,itemJ,itemP,itemS,itemM,itemY,itemL",supportTemplates:"default,hotel,block,nofilter,cinema",searchSource:"miniprogram",ste:"_b100000"},Object.assign(i,I.privacyStatus,{utm_medium:"WEIXINPROGRAM"}));console.log("requestSearchResult query===>",E);var A=function(e,t,a){d.metrics.addPoint({key:"search-result-api",pageName:a,duration:t,step:e})};p.globalData.REQUEST_SEARCHRESULT_WITH_PRELOAD?(console.log("rPromise is from globalData:",p.globalData.REQUEST_SEARCHRESULT_WITH_PRELOAD),m=p.globalData.REQUEST_SEARCHRESULT_WITH_PRELOAD,p.globalData.REQUEST_SEARCHRESULT_WITH_PRELOAD=null):(console.log("rPromise is from request:",p.globalData.REQUEST_SEARCHRESULT_WITH_PRELOAD),m=new Promise((function(t,a){var r=Date.now();(0,u.request)(e(e({},c.requestOptions),{},{url:"".concat(T,"/group/v4/poi/search/miniprogram/").concat(E.cityId),data:E,success:function(e){var a=Date.now()-r;e.duration=a,console.log("requestSearchResult.response.success===>",e),t(e)},fail:function(e){console.log("requestSearchResult.response.fail===>",e),a(e)}}))}))),m.then((function(e){var t=e&&e.duration||null,i=e&&e.pageName||s.default.PAGES.result;e.data&&1401===e.data.code?(A("forceLogin",t,i),r.guideToLogin(e,E),o(e.data)):e.data&&"v5"===e.data.version?(p.mtLogger.error({message:"request-v5",pageUrl:"/".concat(s.default.PAGES.result),extraInfo:{query:E}}),A("v5",t,i),o(e.data),a.redirectTo({url:"/nodata/pages/nodata/nodata?type=network"})):e.data&&"v6"===e.data.version?(A("v6",t,i),n(r.formatResultDataV6(e.data)),(0,l.checkIllegalTemplate)(e.data)):e.data.data&&"direct"===e.data.data.type?(A("direct",t,i),n(e.data.data)):(p.mtLogger.error({message:"fetch_fail: ".concat(T,"/group/v4/poi/search/miniprogram/").concat(E.cityId),pageUrl:"/".concat(s.default.PAGES.result),extraInfo:{data:E,response:e}}),o())})).catch((function(){a.redirectTo({url:"/nodata/pages/nodata/nodata?type=network"})}))})).catch((function(e){console.error("requestSearchResult error==>",e)}))}))},guideToLogin:function(e){var t=this;this.$guideToLoginLock||(this.$guideToLoginLock=!0,a.hideToast(),(0,f.goLogin)().then((function(r){if(t.$guideToLoginLock=!1,r&&r.userId)var i=setTimeout((function(){clearTimeout(i);var e=(0,l.getPageCtx)(),t=(0,l.getUrlString)(e.route,e.options);a.redirectTo({url:"/".concat(t)})}),300);else a.showToast({title:e.data.message,icon:"none",duration:2e3})})))},formatResultDataV5:function(e){return e},formatResultDataV6:function(e){return this.adInfoErrorReporter(e),e},adInfoErrorReporter:function(e){setTimeout((function(){try{var t=e.gathers,a=e.trace,r=t.slice(-1)[0].items.find((function(e){return!!e.adInfo&&!(e.adInfo&&e.adInfo.impressionUrl&&e.adInfo.clickUrl)}));r&&p.mtLogger.error({message:"search-ad-info-error",pageUrl:"/".concat(s.default.PAGES.result),extraInfo:{trace:a,itemAdInfo:r.adInfo,itemTrace:r.trace}})}catch(e){console.error("adInfoErrorReporter.error",e)}}),1e3)},newFormatResult:function(e){var t={},a=this;if(e&&e.display&&e.display.displayTemplate){if((t="itemDynamic"===e.display.displayTemplate?e.display.itemDynamic:e.display["item"+e.display.displayTemplate])&&t.reviewScore&&(e.scoreArr=l.default.getScoreArr(t.reviewScore)),t&&t.imageUrl&&(e.fmtImageUrl=l.default.formatImageUrl(t.imageUrl,"128w_128h_1e_1c","","https")),t&&t.refInfoA&&(t.refInfoA=t.refInfoA.replace(/<[^>]+>/gi,"")),t&&t.refInfoB&&(t.refInfoB=t.refInfoB.replace(/<[^>]+>/gi,"")),t&&t.refInfoC&&(t.refInfoC=t.refInfoC.replace(/<[^>]+>/gi,"")),t&&t.refInfoD&&(t.refInfoD=t.refInfoD.replace(/<[^>]+>/gi,"")),t&&t.refInfoF&&(t.refInfoF=t.refInfoF.replace(/<[^>]+>/gi,"")),t&&t.title&&(e.title=String(t.title).replace(/<[^>]+>/gi,"")),t&&t.openInfo&&(e.openInfo=t.openInfo.replace(/<[^>]+>/gi,"")),t&&t.imageTag&&t.imageTag.icon&&(e.imageTagIcon=t.imageTag.icon.replace("http://","https://")),t&&t.subAbstracts&&t.subAbstracts.length){var r=t.subAbstracts.filter((function(e,t){return t<=2}));r=r.map((function(e){return{message:e.message,dealId:e.dealId,imageTag:e.imageTag,imageUrl:l.default.formatImageUrl(e.imageUrl,"128w_128h_1e_1c","","https"),price:e.price,originPrice:e.originPrice}})),e.subAbstracts=r}if(t&&t.poiClosed&&(e.poiClosed=t.poiClosed,e.poiClosedTips=t.poiClosedTips||c.DEFAULT_VALUES.poiClosedTips,e.hasCover=t.hasCover||c.DEFAULT_VALUES.hasCover),e.business&&e.business.cates){var i=e.business.cates.split(",");i.length&&(e.cate=i)}if(e.business&&e.business.itemId&&(e.business.id=e.business.itemId),t&&t.abstracts&&t.abstracts.length)if("J"===e.display.displayTemplate){var n=t.abstracts.filter((function(t){return("group"==t.type||"pay"==t.type)&&a.isExposableAbstract(t,e)})),o=n.find((function(e){return"pay"==e.type}));e.abstractsDefaultShowSize=o?3:2,e.abstracts=n}else t.abstracts.forEach((function(e){e.message&&(e.message=e.message.replace(/<[^>]+>/gi,""))})),e.abstracts=t.abstracts;if(t&&t.refInfoE&&t.refInfoE.length){var s="";s=Array.isArray(t.refInfoE)?t.refInfoE.map((function(e){return e.replace(/<[^>]+>/gi,"")})).join(""):t.refInfoE.replace(/<[^>]+>/gi,""),e.refInfoE=s}t&&t.descriptions&&t.descriptions.length&&(e.descriptions=t.descriptions),e.hasExposure=!1;for(var u=0;u<m.length;u++){var d=m[u];if(e.title&&-1!==e.title.indexOf(d)){e.ban=!0;break}}return!e.display||"aladdin"!==e.display.displayTemplate&&"itemAW"!==e.display.templateName?e:null}},isExposableAbstract:function(e,t){var a=e.dealId&&t.business&&t.business.dealBusiness&&t.business.dealBusiness[e.dealId],r=(0,l.parseQueryString)(a&&(0,l.decodeURIComponentSafely)(a.iUrl));return!a||!a.trace||"dzspu"!==a.trace.type||["1081","850"].includes(r.sputypeofurl)},formatFilterData:function(e){var t=e.areaData||{},a=e.cateData||{};return t.children=t.children||[],a.children=a.children||[],t.level=2,a.level=2,this.addAllOption(t),this.addAllOption(a),t.children.unshift({name:"附近",id:-1,always:!0,children:[{name:"1km",id:"$1000",always:!0},{name:"3km",id:"$3000",always:!0},{name:"5km",id:"$5000",always:!0},{name:"10km",id:"$10000",always:!0},{name:"全城",id:-1,always:!0,noCount:!0}]}),a.children.unshift({name:"全部分类",id:-1,always:!0,children:[{name:"全部分类",text:"全部",id:-1,always:!0}]}),{areaData:t,cateData:a}},addAllOption:function(e){e.children.forEach((function(e){e.id&&e.children&&e.children.length>0&&e.children.unshift({text:"全部",name:e.name,id:e.id,always:!0})}))},reportScreenCapture:function(a){return new Promise((function(r,i){Promise.all([(0,l.getCitiesInfo)(),(0,f.getAuthInfo)()]).then((function(n){var o=t(n,2),s=o[0],l=o[1],d=s.localCityInfo,f=void 0===d?{}:d,m=Object.assign({userid:l.userId||-1,token:l.token||"",uuid:l.uuid||"",openId:l.openId||"",cityId:f.id||1,screen_page:"searchresultpage",version_name:"11.6.200",utm_medium:p.globalData.sysInfo.platform},a);(0,u.request)(e(e({},c.requestOptions),{},{url:"https://optimus-mtsi.meituan.com/mtsi-worker/400",method:"POST",data:m,header:{"content-type":"application/json"},success:function(e){r(e.data)},fail:function(){i(null)}}))})).catch((function(e){console.error("reportScreenCapture error==>",e)}))}))},getPrivacyStatus:function(){var e=this;return new Promise((function(t){var a={mtPtLawSettings:""};p.getPrivacyStatus?p.getPrivacyStatus().then((function(a){t(e.formatSwitches(a.data||a||{}))})).catch((function(e){console.error("getPrivacyStatus.error",e),t(a)})):t(a)}))},formatSwitches:function(e){if(e.privacySwitches&&p.globalData.userId){var t=!0,a=!0;return e.privacySwitches.forEach((function(e){1===e.type&&(t=!e.status),2===e.type&&(a=!e.status)})),{mtPtLawSettings:{contentSwitch:t,adSwitch:a}}}return{mtPtLawSettings:""}},getAbtest:function(){return new Promise((function(e){(0,f.getAuthInfo)().then((function(t){var a={openId:t.openId||""};(0,u.request)({url:"https://web.meituan.com/api/miniprogram/index/search/arenaResult",method:"POST",data:a,success:function(t){e(t.data)},fail:function(t){console.error("getSearchBarUIType.error",t),e(c.DEFAULT_VALUES.abtest)}})})).catch((function(t){console.error("getSearchBarUIType.error",t),e(c.DEFAULT_VALUES.abtest)}))}))}};exports.default=g;
},{isPage:false,isComponent:false,currentFile:'search/utils/api.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/utils/constant.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.METRICS_NAMES=exports.TPL_NAMES=exports.HORN_KEY=exports.ILLEGAL_H5_URL=exports.PAGES=exports.requestOptions=exports.PERF_REPORT_CUSTOM_KEY=exports.METRICS_KEY=exports.TEMPLATE_NAME=exports.AB_CONSTANT=exports.ZHIDA_CATE_ID=exports.ZHIDA_LINK=exports.DEFAULT_VALUES=exports.HOME_PAGE_PATH=exports.BURIED_POINT_KEY=exports.STORAGE_KEY=exports.generateOnlyKey=exports.mTraceId=exports.businessLine=exports.FONT_SIZE_RATIO=exports.WINDOW_BASE_WIDTH=exports.WM_LOCATION_TOFIXED=exports.MAX_PAGENUM=exports.LIMIT_NUM=exports.NOMORE_STR=exports.LOADING_STR=exports.PLACEHOLDER_STR=exports.FILTER_DATA=void 0;var e=getApp();function _(e){var _=arguments.length>1&&void 0!==arguments[1]?arguments[1]:exports.businessLine,a=arguments.length>2&&void 0!==arguments[2]?arguments[2]:exports.mTraceId;return(_=_?_+"-":"")+e+(a=a?"-"+a:"")}exports.FILTER_DATA={defaultFilterData:[{name:"全部分类",key:"cateId",value:-1,path:"-1"},{name:"全城",key:"areaId",value:-1,path:"-1"},{name:"智能排序",key:"sort",value:"default",path:"default"}],defaultSortData:{id:-1,level:1,children:[{name:"智能排序",id:"default"},{name:"评价最高",id:"rating"},{name:"人气最高",id:"solds"},{name:"离我最近",id:"distance"}]},defaultFoodFilterData:{id:-1,isAdvancedFilter:!0,label:[{name:"用餐时段",key:"poi_attr_20043",children:[{id:"$wxapp_null",name:"全部"},{id:20122,name:"早餐"},{id:20123,name:"午餐"},{id:20124,name:"下午茶"},{id:20125,name:"晚餐"},{id:20126,name:"夜宵"}]},{name:"餐厅服务",key:"poi_attr_20033",children:[{id:"$wxapp_null",name:"全部"},{id:20062,name:"买单"},{id:20063,name:"在线点餐"},{id:20064,name:"外卖送餐"},{id:20135,name:"预订"},{id:20065,name:"在线排队"}]},{name:"用餐人数",key:"deal_attr_25",children:[{id:"$wxapp_null",name:"全部"},{id:115,name:"单人餐"},{id:117,name:"双人餐"},{id:111,name:"3~4人"},{id:112,name:"5~10人"},{id:110,name:"10人以上"}]}]},defaultHotelFilterData:{id:-1,isAdvancedFilter:!0,label:[{name:"住宿类型",key:"attr_28",children:[{id:"$wxapp_null",name:"全部"},{id:129,name:"全日房"},{id:130,name:"钟点房"}]},{name:"房型",key:"attr_55",children:[{id:"$wxapp_null",name:"全部"},{id:132,name:"大床房"},{id:134,name:"双床房"},{id:133,name:"单人房"},{id:257,name:"三人间"},{id:258,name:"床位"}]},{name:"价格",key:"attr_27",children:[{id:"$wxapp_null",name:"全部"},{id:"0~50",name:"0-50元"},{id:"50~100",name:"50-100元"},{id:"100~150",name:"100-150元"},{id:"150~200",name:"150-200元"},{id:"200~999999",name:"200元以上"}]},{name:"类型",key:"cateId",children:[{id:"$wxapp_null",name:"全部"},{id:79,name:"经济型酒店"},{id:80,name:"豪华酒店"},{id:381,name:"主题酒店"},{id:383,name:"公寓型酒店"},{id:384,name:"客栈"},{id:385,name:"青年旅社"},{id:382,name:"度假酒店"}]}]}},exports.PLACEHOLDER_STR="请输入商家名、品类或者商圈...",exports.LOADING_STR="加载中...",exports.NOMORE_STR="没有更多了",exports.LIMIT_NUM=8,exports.MAX_PAGENUM=String(10*exports.LIMIT_NUM),exports.WM_LOCATION_TOFIXED=1e6,exports.WINDOW_BASE_WIDTH=750,exports.FONT_SIZE_RATIO=2,exports.businessLine="searchNlp",exports.mTraceId="5286757511422186240",exports.generateOnlyKey=_,exports.STORAGE_KEY={waimaiLocation:"waimai-wxloc-waimai",youxuanLocation:"youxuan-_mall_searchChoice",searchLocation:_("searchLocation"),searchLocationV6:_("searchLocationV6"),navigationBar:_("functionNavigationBarElements"),searchHistory:_("searchHistory")},exports.BURIED_POINT_KEY={beforeSearch:{cid:"c_group_3uenaafi",searchBarMC:"b_group_gejeevkm_mc",historyRecMV:"b_group_7xu5spoq_mv",historyRecMC:"b_group_7xu5spoq_mc",clearHistoryMC:"b_group_o16lijn8_mc",sugListItemMV:"b_group_n16qk720_mv",sugListItemMC:"b_group_n16qk720_mc",searchMC:"b_group_dwsnofxt_mc",searchRankMv:"b_group_recoitem_wxapp_mv",searchRankMc:"b_group_recoitem_wxapp_mc",initiationSearchButtonMv:"b_group_zv3aliu3_mv",initiationSearchButtonMc:"b_group_zv3aliu3_mc",sugSearchButtonMv:"b_group_9oqp6ltv_mv",sugSearchButtonMc:"b_group_9oqp6ltv_mc"},oldSearchResult:{cid:"c_v08khz16",itemMC:"b_63kgf85v",itemMV:"b_yejirlac",waimaiMV:"b_group_meuit20x_mv",waimaiMC:"b_group_meuit20x_mc",noResultMV:"b_zh2nsntz"},searchResultV5:{cid:"c_group_bhy_wxapp",navbarMv:"b_group_navbar_wxapp_mv",navbarMc:"b_group_navbar_wxapp_mc",titleMv:"b_group_title_wxapp_mv",titleMc:"b_group_title_wxapp_mc",addressMv:"b_group_address_wxapp_mv",addressMc:"b_group_address_wxapp_mc",moreMv:"b_group_more_wxapp_mv",moreMc:"b_group_more_wxapp_mc",itemMv:"b_group_ie_wxapp_mv",itemMc:"b_group_ie_wxapp_mc",elementMv:"b_group_ie_wxapp_mv",elementMc:"b_group_ie_wxapp_mc",bhyAladdinMv:"b_group_bhyAladdin_wxapp_mv",abhyAladdinMc:"b_group_bhyAladdin_wxapp_mc",waimaiRecommendMv:"b_group_waist_wxapp_mv",waimaiRecommendMc:"b_group_waist_wxapp_mc",tipMv:"b_group_tips_wxapp_mv",tipMc:"b_group_tips_wxapp_mc",noResultMv:"b_zh2nsntz",discountTagMv:"b_group_ietag_wxapp_mv",discountTagMc:"b_group_ietag_wxapp_mc",discountPopupMv:"b_group_tagdetail_wxapp_mv"},searchResult:{cid:"c_v08khz16",bhyAladdinMv:"b_group_oldAladdin_wxapp_mv",abhyAladdinMc:"b_group_oldAladdin_wxapp_mc"}},exports.HOME_PAGE_PATH="/index/pages/mt/mt",exports.DEFAULT_VALUES={id:-999,cateId:-1,default:-999,searchkey:-999,entrance:1,hasCover:"歇业关闭",poiClosedTips:"抱歉，商家已关店歇业",abtest:-999},exports.ZHIDA_LINK={21239:"/mobike/pages/index/index"},exports.ZHIDA_CATE_ID=["394","74","296","20","20966","2","10","99","21381","21447","21112","21529","22","20423","20066","21274","20691","27","20178","20007","21239","20799","21457","21276"],exports.AB_CONSTANT={SEARCH_PAGE_CLICK_SEARCHBAR_MC:"searchPageClickSearchbarMC",SEARCH_PAGE_INDEX_PV:"searchPageIndexPV",SEARCH_PAGE_START_SEARCH_MC:"searchPageStartSearchMC",SEARCH_PAGE_RECOMMENDED_WORDS_MV:"searchPageRecommendedWordsMV",SEARCH_PAGE_DELETE_HISTORY_MC:"searchPageDeleteHistoryMC",SEARCH_PAGE_RECOMMENDED_WORDS_MC:"searchPageRecommendedWordsMC",SEARCH_PAGE_ITEM_MV:"searchPageItemMV",SEARCH_PAGE_WAIMAICARD_MV:"searchPageWaiMaiCardMV",SEARCH_PAGE_RESULT_PV:"searchPageResultPV",SEARCH_PAGE_NO_RESULT_MV:"searchPageNoResultMV",SEARCH_PAGE_ITEM_MC:"searchPageItemMC",SEARCH_PAGE_SUGGESTED_WORDS_MV:"searchPageSuggestedWordsMV",SEARCH_PAGE_SUGGESTED_WORDS_MC:"searchPageSuggestedWordsMC"},exports.TEMPLATE_NAME={BUSINESS_WAIMAI_V2:"businessWaiMaiV2",BHY_ITEM_R:"bhy_itemR",BUSINESS_GOOD_DOUBLE_ROW:"businessGoodDoubleRow",BUSINESS_EATERY:"businessEatery",BUSINESS_GOODS_V2:"businessGoodsV2"},exports.METRICS_KEY={BEFORE_SEARCH:{FMP:"before-search",history_word:"set_data_history_word",hot_word:"set_data_hot_word",search_rank:"set_data_search_rank",sug_list:"set_data_sug_list"},SEARCH_RESULT:{FMP:"search-result",first_screen:"set_data_handle_search_result_first_screen",rest_screen:"set_data_handle_search_result_rest_screen",get_more_search_list:"set_data_get_more_search_list",get_result_by_filter:"set_data_get_search_result_by_filter"},SEARCH_RESULT_V6:{FMP:"search-result-v6",first_screen:"set_data_handle_search_result_V6_first_screen",rest_screen:"set_data_handle_search_result_V6_rest_screen",search_list_V6:"set_data_get_more_search_list_V6"}},exports.PERF_REPORT_CUSTOM_KEY={NAVIGATE:{metricsName:"wxapp-search.navigate",on_search_bar_confirm:"on_search_bar_confirm_search",on_guide_card_label_tap:"on_guide_card_label_tap_search",on_sug_list_item_tap:"on_sug_list_item_tap_search",on_search_rank_item_tap:"on_search_rank_item_tap_search"},KEYBOARD_EVOKE:"wxapp-search.keyboard.evoke"},exports.requestOptions={mtsi:!0,useSign:!0,useSignAndSiua:!0,useShark:!(e.globalData&&e.globalData.SEARCH_NLP_DISABLE_SHARK)},exports.PAGES={before:"search/pages/before-search/before-search",result:"search/pages/search/search",waimaiAddress:"/waimai/packages/loc/loc-select/loc-select"},exports.ILLEGAL_H5_URL="/index/pages/h5/h5?f_token=1&weburl=",exports.HORN_KEY={resultPagePerformance:"wx_result_page_performance"},exports.TPL_NAMES={miniprogram_wm:1,miniprogram_eatery:1,miniprogram_zong:1,miniprogram_zongV2:1,miniprogram_hotel:1,miniprogram_tour:1,miniprogram_single_spu:1,miniprogram_double_spu:1,bhy_funcD:1,bhy_funcR:1,bhy_funcL:1,bhy_funcM:1,noWaimaiAddress:1,search_dz_header84_bottom_text_price_left:1},exports.METRICS_NAMES={tpl:"mt.weapp.search.illegal.tpl"},exports.default={FILTER_DATA:exports.FILTER_DATA,PLACEHOLDER_STR:exports.PLACEHOLDER_STR,LOADING_STR:exports.LOADING_STR,NOMORE_STR:exports.NOMORE_STR,LIMIT_NUM:exports.LIMIT_NUM,MAX_PAGENUM:exports.MAX_PAGENUM,WM_LOCATION_TOFIXED:exports.WM_LOCATION_TOFIXED,WINDOW_BASE_WIDTH:exports.WINDOW_BASE_WIDTH,FONT_SIZE_RATIO:exports.FONT_SIZE_RATIO,STORAGE_KEY:exports.STORAGE_KEY,BURIED_POINT_KEY:exports.BURIED_POINT_KEY,HOME_PAGE_PATH:exports.HOME_PAGE_PATH,DEFAULT_VALUES:exports.DEFAULT_VALUES,ZHIDA_LINK:exports.ZHIDA_LINK,AB_CONSTANT:exports.AB_CONSTANT,TEMPLATE_NAME:exports.TEMPLATE_NAME,METRICS_KEY:exports.METRICS_KEY,PERF_REPORT_CUSTOM_KEY:exports.PERF_REPORT_CUSTOM_KEY,requestOptions:exports.requestOptions,PAGES:exports.PAGES,ILLEGAL_H5_URL:exports.ILLEGAL_H5_URL,HORN_KEY:exports.HORN_KEY,TPL_NAMES:exports.TPL_NAMES,METRICS_NAMES:exports.METRICS_NAMES};
},{isPage:false,isComponent:false,currentFile:'search/utils/constant.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/utils/event.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var o={};function t(t,n,c){t&&n&&(o[t]=[],o[t].push({_cb:n,_ctx:c}))}function n(t,n){t&&(void 0!==n?o[t]&&(o[t]=o[t].filter((function(o){return o._cb!==n}))):o[t]=[])}function c(t,n){(o[t]=o[t]||[]).forEach((function(o){o._cb.call(o._ctx,n)}))}module.exports={on:function(t,n,c){t&&n&&(o[t]=o[t]||[]).push({_cb:n,_ctx:c})},off:n,emit:c,once:t,onResultExposed:function(o,n,c){t("reportOld".concat(o,"Mv"),n,c)},offResultExposed:function(o,t){n("reportOld".concat(o,"Mv"),t)},triggerResultExposed:function(o){for(var t=arguments.length,n=new Array(t>1?t-1:0),e=1;e<t;e++)n[e-1]=arguments[e];c.apply(void 0,["reportOld".concat(o,"Mv")].concat(n))},onResultV5Exposed:function(o,n,c){t("reportV5".concat(o,"Mv"),n,c)},offResultV5Exposed:function(o,t){n("reportV5".concat(o,"Mv"),t)},triggerV5ResultExposed:function(o){for(var t=arguments.length,n=new Array(t>1?t-1:0),e=1;e<t;e++)n[e-1]=arguments[e];c.apply(void 0,["reportV5".concat(o,"Mv")].concat(n))}};
},{isPage:false,isComponent:false,currentFile:'search/utils/event.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/utils/html-parser.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Object.defineProperty(exports,"__esModule",{value:!0}),exports.default=void 0;var e=/^<([-A-Za-z0-9_]+)((?:\s+[a-zA-Z_:][-a-zA-Z0-9_:.]*(?:\s*=\s*(?:(?:"[^"]*")|(?:'[^']*')|[^>\s]+))?)*)\s*(\/?)>/,t=/^<\/([-A-Za-z0-9_]+)[^>]*>/,r=/([a-zA-Z_:][-a-zA-Z0-9_:.]*)(?:\s*=\s*(?:(?:"((?:\\.|[^"])*)")|(?:'((?:\\.|[^'])*)')|([^>\s]+)))?/g,s=c("area,base,basefont,br,col,frame,hr,img,input,link,meta,param,embed,command,keygen,source,track,wbr"),a=c("a,address,code,article,applet,aside,audio,blockquote,button,canvas,center,dd,del,dir,div,dl,dt,fieldset,figcaption,figure,footer,form,frameset,h1,h2,h3,h4,h5,h6,header,hgroup,hr,iframe,ins,isindex,li,map,menu,noframes,noscript,object,ol,output,p,pre,section,script,table,tbody,td,tfoot,th,thead,tr,ul,video"),n=c("abbr,acronym,applet,b,basefont,bdo,big,br,button,cite,del,dfn,em,font,i,iframe,img,input,ins,kbd,label,map,object,q,s,samp,script,select,small,span,strike,strong,sub,sup,textarea,tt,u,var"),o=c("colgroup,dd,dt,li,options,p,td,tfoot,th,thead,tr"),i=c("checked,compact,declare,defer,disabled,ismap,multiple,nohref,noresize,noshade,nowrap,readonly,selected"),l=c("wxxxcode-style,script,style,view,scroll-view,block");function c(e){for(var t={},r=e.split(","),s=0;s<r.length;s++)t[r[s]]=!0;return t}exports.default=function(c,d){var f,p,u,h=[],b=c;for(h.last=function(){return this[this.length-1]};c;){if(p=!0,h.last()&&l[h.last()])c=c.replace(new RegExp("([\\s\\S]*?)</"+h.last()+"[^>]*>"),(function(e,t){return t=t.replace(/<!--([\s\S]*?)-->|<!\[CDATA\[([\s\S]*?)]]>/g,"$1$2"),d.chars&&d.chars(t),""})),v("",h.last());else if(0==c.indexOf("\x3c!--")?(f=c.indexOf("--\x3e"))>=0&&(d.comment&&d.comment(c.substring(4,f)),c=c.substring(f+3),p=!1):0==c.indexOf("</")?(u=c.match(t))&&(c=c.substring(u[0].length),u[0].replace(t,v),p=!1):0==c.indexOf("<")&&(u=c.match(e))&&(c=c.substring(u[0].length),u[0].replace(e,g),p=!1),p){f=c.indexOf("<");for(var m="";0===f;)m+="<",f=(c=c.substring(1)).indexOf("<");m+=f<0?c:c.substring(0,f),c=f<0?"":c.substring(f),d.chars&&d.chars(m)}if(c==b)throw"Parse Error: "+c;b=c}function g(e,t,l,c){if(t=t.toLowerCase(),a[t])for(;h.last()&&n[h.last()];)v("",h.last());if(o[t]&&h.last()==t&&v("",t),(c=s[t]||!!c)||h.push(t),d.start){var f=[];l.replace(r,(function(e,t){var r=arguments[2]?arguments[2]:arguments[3]?arguments[3]:arguments[4]?arguments[4]:i[t]?t:"";f.push({name:t,value:r,escaped:r.replace(/(^|[^\\])"/g,'$1\\"')})})),d.start&&d.start(t,f,c)}}function v(e,t){if(t){t=t.toLowerCase();for(r=h.length-1;r>=0&&h[r]!=t;r--);}else var r=0;if(r>=0){for(var s=h.length-1;s>=r;s--)d.end&&d.end(h[s]);h.length=r}}v()};
},{isPage:false,isComponent:false,currentFile:'search/utils/html-parser.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/utils/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/regeneratorRuntime");require("../../@babel/runtime/helpers/Arrayincludes");var t=require("../../@babel/runtime/helpers/typeof"),r=require("../../@babel/runtime/helpers/asyncToGenerator"),o=require("../../@babel/runtime/helpers/slicedToArray"),a=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),n=Object.create?function(e,t,r,o){void 0===o&&(o=r),Object.defineProperty(e,o,{enumerable:!0,get:function(){return t[r]}})}:function(e,t,r,o){void 0===o&&(o=r),e[o]=t[r]},i=Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t},c=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var r in e)"default"!==r&&Object.prototype.hasOwnProperty.call(e,r)&&n(t,e,r);return i(t,e),t},s=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0}),exports.checkIllegalTemplate=exports.reportIllegalTemplate=exports.getUrlString=exports.getAdidx=exports.fetchHornData=exports.isLoginOnPhone=exports.getPageCtx=exports.clearWaimaiPosCache=exports.setDataWithIncrement=exports.dateCustomFormat=exports.formatColor=exports.formatTime=exports.formatImageUrl=exports.formatNumber=exports.formatDateWithEmptyStr=exports.getScoreArr=exports.accSub=exports.formatUrl=exports.computerDays=exports.formatTimestamp=exports.formatImgURI=exports.convertTag=exports.selectComponent=exports.getCommonReportData=exports.getCitiesInfo=exports.getCityInfo=exports.setHistorySearchList=exports.gotoPoiPage=exports.getPropagateData=exports.getPoiPageUrl=exports.parseQueryString=exports.decodeURIComponentSafely=exports.compareVersion=exports.getJumpUrl=exports.mapShowType=exports.buildUpOptions=void 0;var p=c(require("../../npm/@mtfe/mt-weapp-city/index.js")),u=require("./constant"),l=require("../npm/jump/dist/main.js"),g=require("../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),m=s(require("./wx")),d=getApp(),f=(0,l.createUrlAdaptor)("wx","1.0.0");function h(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=e||{},o=r.businessInformation,a=void 0===o?{}:o,n=r.cateInfo,i=void 0===n?{}:n,c=w(t.jumperUrl||e.jumperUrl||"")||{},s=c.poiId||c.poi_id||c.restaurant_id||"poi"===e.type&&e.wmPoiIdStr||"poi"===e.type&&e.id,p=c.spuId||c.spu_id||c.sku_id||c.searchSkuIds||"poi"!==t.type&&t.id,u=c.poi_id_str||"",l={poiId:s,spuId:p,poiIdStr:u,jumpUrl:t.jumperUrl?t.jumperUrl:e.jumperUrl||"",spuType:"poi"===t.type?e.type:t.type||"",cate:i.firstFrontCateIds&&i.firstFrontCateIds[0]||"",url:encodeURIComponent&&encodeURIComponent(c.url||"")+"%26product%3Dmtwxapp"};return Object.assign(l,x(a))}function x(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=e.showType;return Object.assign(e,{showType:{0:"5",10:"1"}[t]||t})}function y(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=(null==e?void 0:e.split("?"))||[],a=o(r,2),n=a[0],i=void 0===n?"":n,c=a[1],s=void 0===c?"":c;if(!s)return i;var p=s.split("&").filter((function(e){var r=e.split("="),a=o(r,2),n=a[0],i=a[1];return!(t.includes(n)&&!i)})).join("&");return"".concat(i,"?").concat(p)}function v(){return(v=r(e().mark((function t(r,o){var a,n;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:return e.next=2,f.fetch();case 2:return a=h(r||{},o||{}),e.next=5,f.getUrl(a);case 5:return n=y(n=e.sent,["poi_id_str"]),e.abrupt("return",n||"");case 8:case"end":return e.stop()}}),t)})))).apply(this,arguments)}function I(e,t){for(var r=e.split("."),o=t.split("."),a=Math.max(r.length,o.length);r.length<a;)r.push("0");for(;o.length<a;)o.push("0");for(var n=0;n<a;n++){var i=parseInt(r[n]),c=parseInt(o[n]);if(i>c)return 1;if(i<c)return-1}return 0}function b(e){try{return decodeURIComponent(e)}catch(t){return getApp&&getApp().mtLogger.error({message:"URI Component not decodable: ".concat(e),pageUrl:"/".concat(u.PAGES.result),extraInfo:{error:t}}),e}}function w(e){var t={};if(!e||"string"!=typeof e)return{};for(var r=e.split("?"),o=null,a=null,n=null,i=1;i<r.length;i++)for(var c=r[i].split("&"),s=0;s<c.length;s++)(o=c[s].split("="))[0]&&(a=o[0],n=void 0!==o[1]?b(o[1]):"",t[a]=n,-1!==n.indexOf("?")&&(t=Object.assign(t,w(n))));return t}function S(e){return C.apply(this,arguments)}function C(){return(C=r(e().mark((function t(r){var o,n,i,c,s,p,u,l,g,m,d,f,h,x;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(o=r.id,n=r.showtype,i=r.cate,c=r.movieid,s=r.wmid,p=r.displaytemplate,u=r.sgpoi,l=r.spuid,g=r.sug_template,m=r.maicaipoi,d=r.maicaipoiid,f=r.iUrl,h="",x=!1,!g){e.next=20;break}e.t0=g,e.next="hotel"===e.t0||"food"===e.t0||"travel"===e.t0||"shopping"===e.t0||"cinema"===e.t0?7:"normal"===e.t0?9:"shangou"===e.t0||"shangou_spu"===e.t0?11:"waimai"===e.t0||"waimai_spu"===e.t0?13:(e.t0,15);break;case 7:return h="/index/pages/poi/poi?source=search&showtype=".concat(g,"&cate=").concat(i,"&id=").concat(o,"&movieid=").concat(c,"&propagateData=").concat(_(f)),e.abrupt("break",18);case 9:return h="/index/pages/poi/poi?source=search&showtype=zhenguo&cate=".concat(i,"&id=").concat(o),e.abrupt("break",18);case 11:return h=s?"/shangou/pages/restaurant/restaurant?poi_id=".concat(s,"&g_source=150"):"/index/pages/poi/poi?source=search&showtype=".concat(g,"&cate=").concat(i,"&id=").concat(o,"&movieid=").concat(c),e.abrupt("break",18);case 13:return h=s?"/waimai/pages/restaurant/restaurant?poi_id=".concat(s,"&g_source=162"):"/index/pages/poi/poi?source=search&showtype=".concat(g,"&cate=").concat(i,"&id=").concat(o,"&movieid=").concat(c),e.abrupt("break",18);case 15:return console.log("暂不支持的sug template"),h="/index/pages/poi/poi?source=search&showtype=".concat(g,"&cate=").concat(i,"&id=").concat(o,"&movieid=").concat(c),e.abrupt("break",18);case 18:e.next=32;break;case 20:if("P"!==p){e.next=31;break}if(!m){e.next=25;break}h=l?"/maicai/pages/index/index?protocol=imaicai%3A%2F%2Fwww.maicai.com%2Fdetail%3FskuId%3D".concat(l,"%26poiId%3D").concat(d):"/maicai/pages/index/index?poiId=".concat(d),e.next=29;break;case 25:if(s){e.next=28;break}return a.showToast({title:"抱歉，该商家小程序内不支持，请使用美团APP",icon:"none",duration:2e3}),e.abrupt("return");case 28:u?h=l?"/shangou/pages/restaurant/restaurant?poi_id=".concat(s,"&spu_id=").concat(l,"&g_source=151"):"/shangou/pages/restaurant/restaurant?poi_id=".concat(s,"&g_source=150"):(x=!0,h=l?"/waimai/pages/restaurant/restaurant?poi_id=".concat(s,"&spu_id=").concat(l,"&g_source=163"):"/waimai/pages/restaurant/restaurant?poi_id=".concat(s,"&g_source=162"));case 29:e.next=32;break;case 31:h="/index/pages/poi/poi?source=search&showtype=".concat(n,"&cate=").concat(i,"&id=").concat(o,"&movieid=").concat(c,"&propagateData=").concat(_(f));case 32:return console.log("url:",h),e.abrupt("return",{url:h,wmNative:x});case 34:case"end":return e.stop()}}),t)})))).apply(this,arguments)}function _(e){if(!e)return"";var t,r=w(e);try{t=JSON.parse(r.propagateData).contentTransparent}catch(e){t=r.propagateData||""}return t}function D(e,t){S(e).then((function(e){var r=e.url;e.wmNative;m.default.navigateTo({url:r},t)})).catch((function(e){console.error("gotoPoiPage error==>",e)}))}function P(e){try{for(var t=a.getStorageSync(u.STORAGE_KEY.searchHistory)||[],r=0;r<t.length;r++)if(e.query===t[r].query){t.splice(r,1);break}t.unshift(e),t.length>10&&(t.length=10),a.setStorageSync(u.STORAGE_KEY.searchHistory,t)}catch(e){a.removeStorageSync(u.STORAGE_KEY.searchHistory)}}function M(){return new Promise((function(e,t){Promise.all([p.getMarsCityInfo(),d.getCityInfo()]).then((function(r){r&&r[0]&&r[1]?r[0].id&&r[1].id?r[0].id!=r[1].id?e(r[1]):e(r[0]):t("CityId Error"):t("CityInfo Error")})).catch((function(e){console.error("getCityInfo error==>",e)}))}))}function U(){var e=this.data.options,t=e.search_source,r=e.entrance,o=e.cateId;return{keyword:this.data.searchBarData.inputValue||"",searchkey:this.data.searchBarData.inputValue||this.data.searchBarData.placeholder||"",search_key:this.data.searchBarData.inputValue||this.data.searchBarData.placeholder||"",entrance:r||1,source:null==t?8:t,cate_id:o||-1,extra:{}}}function T(e,t){var r=null,o=null,a=0;return new Promise((function(n,i){(r=t.selectComponent(e))?n(r):o=setInterval((function(){a<10?((r=t.selectComponent(e))&&(clearInterval(o),n(r)),a++):(clearInterval(o),i(r))}),200)}))}function k(e){var t={strike:"s"};return t[e]?t[e]:e}function j(e,t){t=Object.assign({},t),e=(e=b(e)).replace("img.meituan.net","p0.meituan.net");var r=/p([0-1]{1})\.meituan\.net(\/[^@]+)@?(.*)?/;if(r.test(e)){var a=r.exec(e),n=o(a,4),i=(n[0],n[1]),c=n[2],s=n[3];c=c.replace("/w.h/","/");var p=Object.keys(t).map((function(e){return"".concat(t[e]).concat(e)})).join("_");return p&&(s=(s?"".concat(s,"|"):"")+p),i=[].reduce.call(c,(function(e,t){return e+t.charCodeAt(0)|0}),0)%2,"http://p".concat(i,".meituan.net").concat(c).concat(s?"@".concat(s):"")}return e}function O(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:Date.now(),t=new Date(e).getDate(),r=new Date(e).getMonth()+1;return"".concat(r,"月").concat(t,"日")}function E(e,t){if(e&&t)return Number(e)!==Number(t)?Math.ceil((t-e)/1e3/3600/24):0}function R(e,t){if(t=t||null){var r=Object.keys(t).map((function(e){return e+"="+t[e]}));e+="?"+(r=r.join("&"))}return e}function A(e,t){var r,o,a,n;try{r=e.toString().split(".")[1].length}catch(e){r=0}try{o=t.toString().split(".")[1].length}catch(e){o=0}return n=Math.max(r,o),a=Math.pow(10,n),Number(((e*a-t*a)/a).toFixed(n))}function q(e){for(var t=[0,0,0,0,0],r=0;r<5;r++){var o=A(e,r);if(o>=.8)t[r]=1;else{if(!(o<=.2)){t[r]=2;break}t[r]=0}}return t}function N(e){return[e.getFullYear(),e.getMonth()+1,e.getDate()].map(F).join("")}function F(e){return(e=e.toString())[1]?e:"0"+e}function H(e,t,r,o){e=e||"";try{e=b(e)}catch(t){console.error(t),console.error("=================="+e)}o=o?o+":":"";var a={"2g":"10Q","3g":"30Q","4g":"50Q",wifi:"50Q"},n="50Q";return a[(r+="").toLowerCase()]&&(n=a[r.toLowerCase()]),t=(t=t||"192w_192h_1e_1c")+"_"+n,t=e.indexOf("@")>0?"|"+t:/mss\.sankuai\.com/.test(e)?"":"@"+t,e.replace("/w.h/","/").replace("http:",o||"")+t}function L(e){var r,o=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"yyyy-MM-dd",a=o;if(!e)return"";if("object"!==t(e)){var n=parseInt(e);10===n.toString().length&&(n*=1e3),r=new Date(n)}else r=e;var i={"M+":r.getMonth()+1,"d+":r.getDate(),"h+":r.getHours(),"m+":r.getMinutes(),"s+":r.getSeconds(),"q+":Math.floor((r.getMonth()+3)/3),S:r.getMilliseconds(),w:"日一二三四五六"[r.getDay()]};for(var c in/(y+)/.test(a)&&(a=a.replace(RegExp.$1,String(r.getFullYear()).substr(4-RegExp.$1.length))),i)new RegExp("("+c+")").test(a)&&(a=a.replace(RegExp.$1,1===RegExp.$1.length?i[c]:("00"+String(i[c])).substr(String(i[c]).length)));return a}function W(e){if(!e)return e;if(9===e.length){var t=e.substring(1,3);return"#"+e.substring(3)+t}return e}function Q(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:"MM月dd日";try{var r=new Date,o=r.getFullYear(),a=r.getMonth(),n=r.getDate(),i=new Date(o,a,n+1),c=new Date(o,a,n+2),s=L(r,"yyyy-MM-dd"),p=e;(!e||e<s)&&(p=L(r,"yyyy-MM-dd"));var u=p,l=new Date(p),g=L(l,t);return{day:g,customTip:u===L(r,"yyyy-MM-dd")?"今天":u===L(i,"yyyy-MM-dd")?"明天":u===L(c,"yyyy-MM-dd")?"后天":" 周"+"日一二三四五六"[l.getDay()],weekTip:" 周"+"日一二三四五六"[l.getDay()],customDay:p}}catch(e){return{}}}function V(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:"",t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],r=arguments.length>2&&void 0!==arguments[2]?arguments[2]:0;return t.reduce((function(t,o,a){return t["".concat(e,"[").concat(a+r,"]")]=o,t}),{})}function Y(){try{a.removeStorageSync(u.STORAGE_KEY.searchLocationV6)}catch(e){console.error("setStorageSync_search.wxloc",e)}}function G(){var e=getCurrentPages&&getCurrentPages()||[];return e[e.length-1]||{}}function B(){var e;try{e=a.getSystemInfoSync()}catch(t){e={},console.error(t)}return["ios","android"].includes(e.platform)}function K(e){var t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{},r=d.HornLite;return r&&r.fetch?r.fetch(e,t).catch((function(e){return console.error("fetchHornData.error",e),{}})):Promise.resolve({})}function $(e,t){return e&&void 0!==e.offset&&t&&void 0!==t.item_index?parseInt(e.offset)+parseInt(t.item_index)+1:0}function J(e,t){if(t){var r=Object.keys(t).map((function(e){return"".concat(e,"=").concat(t[e])})).join("&");return"".concat(e,"?").concat(r)}return e}function z(e){g.metrics.add&&g.metrics.add(u.METRICS_NAMES.tpl,{tplName:e})}function X(e){var t=e||{},r=t.gathers,o=void 0===r?[]:r,a=t.tab,n=void 0===a?{}:a,i=n&&n.elements&&n.elements.map((function(e){return e&&e.id}))||[];o&&o.forEach((function(e){var t=e||{},r=t.items,o=void 0===r?[]:r,a=t.id,n=void 0===a?"":a;i.includes(n)&&o&&o.forEach((function(e){e&&e.templateName&&!u.TPL_NAMES[e.templateName]&&z(e.templateName)}))}))}exports.buildUpOptions=h,exports.mapShowType=x,exports.getJumpUrl=function(e,t){return v.apply(this,arguments)},exports.compareVersion=I,exports.decodeURIComponentSafely=b,exports.parseQueryString=w,exports.getPoiPageUrl=S,exports.getPropagateData=_,exports.gotoPoiPage=D,exports.setHistorySearchList=P,exports.getCityInfo=M,exports.getCitiesInfo=function(){return Promise.all([p.getMarsCityInfo(),p.getCityInfo()]).then((function(e){var t=o(e,2);return{localCityInfo:t[0],offsiteCityInfo:t[1]}})).catch((function(e){return console.error("getCitiesInfo.error==>",e),{}}))},exports.getCommonReportData=U,exports.selectComponent=T,exports.convertTag=k,exports.formatImgURI=j,exports.formatTimestamp=O,exports.computerDays=E,exports.formatUrl=R,exports.accSub=A,exports.getScoreArr=q,exports.formatDateWithEmptyStr=N,exports.formatNumber=F,exports.formatImageUrl=H,exports.formatTime=L,exports.formatColor=W,exports.dateCustomFormat=Q,exports.setDataWithIncrement=V,exports.clearWaimaiPosCache=Y,exports.getPageCtx=G,exports.isLoginOnPhone=B,exports.fetchHornData=K,exports.getAdidx=$,exports.getUrlString=J,exports.reportIllegalTemplate=z,exports.checkIllegalTemplate=X,exports.default={getPoiPageUrl:S,gotoPoiPage:D,setHistorySearchList:P,compareVersion:I,getCityInfo:M,getCommonReportData:U,decodeURIComponentSafely:b,parseQueryString:w,selectComponent:T,formatTime:L,formatColor:W,dateCustomFormat:Q,formatImgURI:j,formatTimestamp:O,computerDays:E,formatUrl:R,getScoreArr:q,formatDateWithEmptyStr:N,formatImageUrl:H,convertTag:k,setDataWithIncrement:V,clearWaimaiPosCache:Y,getPageCtx:G,isLoginOnPhone:B,fetchHornData:K,getAdidx:$,getUrlString:J,reportIllegalTemplate:z,checkIllegalTemplate:X};
},{isPage:false,isComponent:false,currentFile:'search/utils/index.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/utils/login.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/objectSpread2"),r=require("../../@babel/runtime/helpers/slicedToArray"),o=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0}),exports.goLogin=exports.getAuthInfo=void 0;var t=o(require("./api"));exports.getAuthInfo=function(){var o=getApp(),n=o.accountSDK;return Promise.all([n.getWxIds(),n.getAuthInfo(!1),o.getUUID(),t.default.getPrivacyStatus()]).then((function(o){var t=r(o,4),n=t[0],u=t[1],i=t[2],c=t[3];return e(e(e({},n),u),{},{uuid:i,privacyStatus:c})})).catch((function(e){return console.error("getAuthInfo.error",e),{}}))},exports.goLogin=function(){return getApp().accountSDK.login({forceLogin:!0,waitBack:!1}).then((function(e){return console.log("goLogin.authInfo",e),e||(console.error("goLogin.error","获取用户信息失败"),null)})).catch((function(e){return console.error("goLogin.error",e),null}))};
},{isPage:false,isComponent:false,currentFile:'search/utils/login.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/utils/preload.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0}),exports.toSearchAndFetchData=void 0;var t=e(require("../utils/wx"));exports.toSearchAndFetchData=function(e,r){e.APP;var o=e.routeType,a=e.path;e.options,e.keyword,t.default[o]({url:a},r)};
},{isPage:false,isComponent:false,currentFile:'search/utils/preload.js'});;__wxRoute = undefined;__wxRouteBegin = undefined;__wxAppCurrentFile__=undefined;define("search/utils/wx.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../@babel/runtime/helpers/typeof"),a=require("../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1});Object.defineProperty(exports,"__esModule",{value:!0});var s=require("../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),c=require("../utils/constant"),r={redirectTo:function(r,t){var o=r.success,p=r.fail;return r.success=function(a){t&&"object"===e(t)&&(console.log("redirectTo success使用perfs参数：",t),s.perf.add(c.PERF_REPORT_CUSTOM_KEY.NAVIGATE.metricsName,{value:100,success:1,pageName:t.pageName,searchType:t.searchType,jumpType:"redirectTo"})),"function"==typeof o&&o(a)},r.fail=function(a){t&&"object"===e(t)&&(console.log("redirectTo fail使用perfs参数：",t),s.perf.add(c.PERF_REPORT_CUSTOM_KEY.NAVIGATE.metricsName,{value:100,success:0,pageName:t.pageName,searchType:t.searchType,jumpType:"redirectTo"})),"function"==typeof p&&p(a)},a.redirectTo(r)},navigateTo:function(r,t){var o=r.success,p=r.fail;return r.success=function(a){t&&"object"===e(t)&&(console.log("navigateTo success使用perfs参数：",t),s.perf.add(c.PERF_REPORT_CUSTOM_KEY.NAVIGATE.metricsName,{value:100,success:1,pageName:t.pageName,searchType:t.searchType,jumpType:"navigateTo"})),"function"==typeof o&&o(a)},r.fail=function(a){t&&"object"===e(t)&&(console.log("navigateTo fail使用perfs参数：",t),s.perf.add(c.PERF_REPORT_CUSTOM_KEY.NAVIGATE.metricsName,{value:100,success:0,pageName:t.pageName,searchType:t.searchType,jumpType:"navigateTo"})),"function"==typeof p&&p(a)},a.navigateTo(r)}};exports.default=r;
},{isPage:false,isComponent:false,currentFile:'search/utils/wx.js'});$gwx80_XC_0=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_0 || [];
function gz$gwx80_XC_0_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'historySearch'])
Z([[2,'&&'],[[7],[3,'searchHistoryList']],[[2,'>'],[[6],[[7],[3,'searchHistoryList']],[3,'length']],[1,0]]])
Z([3,'history'])
Z([3,'onDelHistoryTap'])
Z([3,'del-icon-wrapper'])
Z([3,'del-icon'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/clear%403x.png'])
Z([[7],[3,'searchHistoryList']])
Z([3,'index'])
Z([[8],'item',[[7],[3,'item']]])
Z([3,'label'])
Z([3,'hotSearch'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[7],[3,'hotwordList']],[[2,'>'],[[6],[[7],[3,'hotwordList']],[3,'length']],[1,0]]],[[6],[[7],[3,'hotwordList']],[1,0]]],[[6],[[6],[[7],[3,'hotwordList']],[1,0]],[3,'query']]])
Z([[7],[3,'hotwordList']])
Z(z[8])
Z(z[9])
Z(z[10])
Z([3,'searchRank'])
Z([[7],[3,'inputValue']])
Z([[7],[3,'options']])
Z([[7],[3,'placeholder']])
Z([[7],[3,'rankList']])
Z([[7],[3,'source']])
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'fst-root'])
Z([[7],[3,'segmentsV2']])
Z([[6],[[7],[3,'item']],[3,'template']])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'searchHistoryList',[[7],[3,'searchHistoryList']]]],[[8],'hotwordList',[[7],[3,'hotwordList']]]],[[8],'rankList',[[7],[3,'rankList']]]],[[8],'inputValue',[[7],[3,'inputValue']]]],[[8],'placeholder',[[7],[3,'placeholder']]]],[[8],'options',[[7],[3,'options']]]],[[8],'source',[[7],[3,'source']]]])
Z(z[26])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_0_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_0=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_0=true;
var x=['./search/components/component-before-search/before-search.wxml','../../tpls/label/label.wxml'];d_[x[0]]={}
d_[x[0]]["historySearch"]=function(e,s,r,gg){
var z=gz$gwx80_XC_0_1()
var b=x[0]+':historySearch'
r.wxVkey=b
gg.f=$gdc(f_["./search/components/component-before-search/before-search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,1,e,s,gg)){oB.wxVkey=1
var xC=_n('view')
_rz(z,xC,'class',2,e,s,gg)
var oD=_mz(z,'view',['bindtap',3,'class',1],[],e,s,gg)
var fE=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oD,fE)
_(xC,oD)
var cF=_v()
_(xC,cF)
var hG=function(cI,oH,oJ,gg){
var aL=_v()
_(oJ,aL)
var tM=_oz(z,10,cI,oH,gg)
var eN=_gd(x[0],tM,e_,d_)
if(eN){
var bO=_1z(z,9,cI,oH,gg) || {}
var cur_globalf=gg.f
aL.wxXCkey=3
eN(bO,bO,aL,gg)
gg.f=cur_globalf
}
else _w(tM,x[0],1,524)
return oJ
}
cF.wxXCkey=2
_2z(z,7,hG,e,s,gg,cF,'item','index','index')
_(oB,xC)
}
oB.wxXCkey=1
oB.wxXCkey=3
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["hotSearch"]=function(e,s,r,gg){
var z=gz$gwx80_XC_0_1()
var b=x[0]+':hotSearch'
r.wxVkey=b
gg.f=$gdc(f_["./search/components/component-before-search/before-search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_v()
_(r,oB)
if(_oz(z,12,e,s,gg)){oB.wxVkey=1
var xC=_v()
_(oB,xC)
var oD=function(cF,fE,hG,gg){
var cI=_v()
_(hG,cI)
var oJ=_oz(z,16,cF,fE,gg)
var lK=_gd(x[0],oJ,e_,d_)
if(lK){
var aL=_1z(z,15,cF,fE,gg) || {}
var cur_globalf=gg.f
cI.wxXCkey=3
lK(aL,aL,cI,gg)
gg.f=cur_globalf
}
else _w(oJ,x[0],1,898)
return hG
}
xC.wxXCkey=2
_2z(z,13,oD,e,s,gg,xC,'item','index','index')
}
oB.wxXCkey=1
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
d_[x[0]]["searchRank"]=function(e,s,r,gg){
var z=gz$gwx80_XC_0_1()
var b=x[0]+':searchRank'
r.wxVkey=b
gg.f=$gdc(f_["./search/components/component-before-search/before-search.wxml"],"",1)
if(p_[b]){_wl(b,x[0]);return}
p_[b]=true
try{
var oB=_mz(z,'search-rank',['inputValue',18,'options',1,'placeholder',2,'rankList',3,'source',4],[],e,s,gg)
_(r,oB)
}catch(err){
p_[b]=false
throw err
}
p_[b]=false
return r
}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_0_1()
var oH=e_[x[0]].i
_ai(oH,x[1],e_,x[0],1,1)
var cI=_mz(z,'view',['capture-bind:touchstart',23,'class',1],[],e,s,gg)
var oJ=_v()
_(cI,oJ)
var lK=function(tM,aL,eN,gg){
var oP=_v()
_(eN,oP)
var xQ=_oz(z,28,tM,aL,gg)
var oR=_gd(x[0],xQ,e_,d_)
if(oR){
var fS=_1z(z,27,tM,aL,gg) || {}
var cur_globalf=gg.f
oP.wxXCkey=3
oR(fS,fS,oP,gg)
gg.f=cur_globalf
}
else _w(xQ,x[0],1,1376)
return eN
}
oJ.wxXCkey=2
_2z(z,25,lK,e,s,gg,oJ,'item','index','{{item.template}}')
_(r,cI)
oH.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_0";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_0();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-before-search/before-search.wxml'] = [$gwx80_XC_0, './search/components/component-before-search/before-search.wxml'];else __wxAppCode__['search/components/component-before-search/before-search.wxml'] = $gwx80_XC_0( './search/components/component-before-search/before-search.wxml' );
	;__wxRoute = "search/components/component-before-search/before-search";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-before-search/before-search.js";define("search/components/component-before-search/before-search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=require("../../../@babel/runtime/helpers/slicedToArray"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),r=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var o=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),s=r(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),n=require("../../utils/index"),c=require("../../utils/preload.js"),d=require("../../utils/constant.js"),u=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),h=r(require("../../utils/wx")),p=require("../../utils/login"),l=getApp(),E=d.BURIED_POINT_KEY.beforeSearch.cid,_={properties:{placeholder:{type:String},inputValue:{type:String},options:{type:Object},source:{type:Number}},data:{hotWordTitle:"猜你想找",hotwordList:[],searchHistoryTitle:"历史搜索",searchHistoryList:[],fillRestPage:""},perfSetComponentConfig:function(){return{useCurrentSelectQuery:!0}},lifetimes:{created:function(){this.reportLock=!1},attached:function(){this.reportLock=!0,this.initPosition(),this.getRequestData(),this.getHistoryData()},detached:function(){}},pageLifetimes:{show:function(){this.reportLock?this.reportLock=!1:(this.getHistoryData(),this.reportHotwordListMV(this.data.hotwordList,this.data.hotWordTitle))}},methods:{initPosition:function(){var t=l.getMenuRect(l.globalData.sysInfo||i.getSystemInfoSync()).top;this.setData({fillRestPage:"height: calc(100vh - ".concat(t,"px - 62rpx);")})},getRequestData:function(){var t,i=this;l.globalData.REQUEST_BEFORESEARCH_WITH_PRELOAD?(t=l.globalData.REQUEST_BEFORESEARCH_WITH_PRELOAD,l.globalData.REQUEST_BEFORESEARCH_WITH_PRELOAD=null):t=Promise.all([(0,n.getCitiesInfo)(),(0,p.getAuthInfo)()]).then((function(t){var i=a(t,2),r=i[0],o=i[1],s=r.localCityInfo,n=void 0===s?{}:s,c=r.offsiteCityInfo,h=void 0===c?{}:c,p={version_name:"12.0.206",uuid:o.uuid||"",userid:o.userId||-1,userid64:o.userId||-1,appType:"wx_xiaochengxu",utm_medium:"android",supportSplitHistory:2,ci:h.id||1,mypos:"".concat(n.lat||-1,",").concat(n.lng||-1)};return(0,u.request)(e(e({},d.requestOptions),{},{url:"https://apimobile.meituan.com".concat("/group/v1/deal/searchpage/hotword/city/divide/hotrecommend/",p.ci),data:e(e({},p),o.privacyStatus)}))})),t.then((function(t){var e=t&&t.data&&t.data.data&&t.data.data.segmentsV2||[],a=i.getGuessData(e),r=i.getRankData(e);i.metricsSetData({segmentsV2:e,hotwordList:a},(function(){i.metricsSetData({rankList:r},(function(){var t=setInterval((function(){clearInterval(t),i.reportHotwordListMV(i.data.hotwordList,i.data.hotWordTitle),i.reportLock=!1}),100)}),{key:d.METRICS_KEY.BEFORE_SEARCH.search_rank})}),{key:d.METRICS_KEY.BEFORE_SEARCH.hot_word,fmp:!0,fmpParams:{key:d.METRICS_KEY.BEFORE_SEARCH.FMP}})})).catch((function(t){console.error("requestHotwordList error==>",t)}))},getGuessData:function(t){var a=this,i=(((t||[]).filter((function(t){return"hotSearch"===t.template}))[0]||{}).hotwordSegments||[]).filter((function(t){return"default"===t.template}))[0]||{},r=[];return i&&i.items&&i.items.length>0&&(r=i.items.map((function(t,i){return e(e({},t),{},{tag:JSON.stringify(t._statTag),from:"hotwordList",index:i,title:a.data.hotWordTitle})}))),r},getRankData:function(t){return((t||[]).filter((function(t){return"searchRank"===t.template}))[0]||{}).hotwordSegments||[]},getHistoryData:function(){var t,a=this;try{t=i.getStorageSync(d.STORAGE_KEY.searchHistory)||[]}catch(e){t=[]}var r=t.map?t.map((function(t,a){return e(e({},t),{},{from:"historyList",index:a,title:"历史搜索"})})):[];this.metricsSetData({searchHistoryList:r},(function(){var t=setInterval((function(){clearInterval(t),a.reportSearchHistoryListMV(a.data.searchHistoryList,a.data.searchHistoryTitle)}),100)}),{key:d.METRICS_KEY.BEFORE_SEARCH.history_word})},onDelHistoryTap:function(){try{i.removeStorageSync(d.STORAGE_KEY.searchHistory)}catch(t){console.log("remove storage failed",t)}this.setData({searchHistoryList:[]}),this.reportDelHistoryMC()},onLabelTap:function(t){var a="";switch(t.currentTarget.dataset.item.from){case"hotwordList":a="hotwordList";break;case"historyList":default:a="historyList"}this.reportLabelTapMcAndGoTo(e(e({},t.currentTarget.dataset.item),{},{source:"pingtai",from:a}))},reportHotwordListMV:function(e,a){var i=this,r=this.data.options.entrance;(e||[]).forEach((function(e,o){var n={searchkey:e.query||d.DEFAULT_VALUES.searchkey,keyword:i.data.inputValue||i.data.placeholder||d.DEFAULT_VALUES.searchkey,entrance:r||1,source:1,cate_id:i.data.options&&i.data.options.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_RECOMMENDED_WORDS_MV,"new"),trace:e.tag,title:a,index:o,type:"default",button_name:e.word,id:d.DEFAULT_VALUES.id};s.default.moduleView(d.BURIED_POINT_KEY.beforeSearch.historyRecMV,n,{cid:E})}))},reportSearchHistoryListMV:function(e,a){var i=this,r=this.data.options.entrance;e.forEach((function(e,o){var n={searchkey:e.query||d.DEFAULT_VALUES.searchkey,keyword:i.data.inputValue||i.data.placeholder||d.DEFAULT_VALUES.searchkey,entrance:r||1,source:3,cate_id:e.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_RECOMMENDED_WORDS_MV,"new"),trace:e.tag||{},title:a,index:o,type:e.poiid?"poi":"default",button_name:e.query,id:e.poiid||d.DEFAULT_VALUES.id};s.default.moduleView(d.BURIED_POINT_KEY.beforeSearch.historyRecMV,n,{cid:E})}))},reportDelHistoryMC:function(){var e=this.data.options.entrance,a={searchkey:d.DEFAULT_VALUES.searchkey,keyword:this.data.inputValue||this.data.placeholder||d.DEFAULT_VALUES.searchkey,entrance:e||1,cate_id:this.data.options&&this.data.options.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_DELETE_HISTORY_MC,"new")};s.default.moduleClick(d.BURIED_POINT_KEY.beforeSearch.clearHistoryMC,a,{cid:E})},reportLabelTapMcAndGoTo:function(e){var a=this.data.options.entrance;if(e.query){var i=e.query,r=e.icon,o=e.poiid,u=e.showtype,p=e.cate,_=e.from,y=e.word,f=e.index,m=e.title,S=e.tag,A=e.sug_template,T=e.cateid,L=e.channelJump,g=e._jumpNeed,R=e._type,D=e.wmid;this.data.source="historyList"===_?3:"hotwordList"===_?1:this.data.source;var w={searchkey:i,keyword:this.data.inputValue||this.data.placeholder||"",entrance:a||1,source:this.data.source||8,cate_id:this.data.options&&this.data.options.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_RECOMMENDED_WORDS_MC,"new"),trace:S||{},title:m,index:f,type:o?"poi":"default",button_name:y||i,id:o||d.DEFAULT_VALUES.id},C={};C[E]={bid:d.BURIED_POINT_KEY.beforeSearch.historyRecMC,searchkey:i,keyword:this.data.inputValue||this.data.placeholder||"",entrance:a||1,source:this.data.source,cate_id:this.data.options&&this.data.options.cateId||d.DEFAULT_VALUES.cateId,abtest:t({},d.AB_CONSTANT.SEARCH_PAGE_RECOMMENDED_WORDS_MC,"new"),trace:S||{},title:m,index:f,type:o?"poi":"default",button_name:y||i,id:o||d.DEFAULT_VALUES.id},s.default.setTagWithCtx((0,n.getPageCtx)(),"group",C),s.default.moduleClick(d.BURIED_POINT_KEY.beforeSearch.historyRecMC,w,{cid:E}),(0,n.setHistorySearchList)({query:i,icon:r,poiid:o,showtype:u,cate:p,cateid:T,type:o?"poi":"default",channelJump:L,sug_template:A,_jumpNeed:g,_type:R,wmid:D});var I={pageName:d.PAGES.before,searchType:d.PERF_REPORT_CUSTOM_KEY.NAVIGATE.on_guide_card_label_tap},U=L&&L.iUrl||g&&g.iUrl;"guide"===R&&U&&!/^imeituan:/.test(U)?h.default.navigateTo({url:U},I):o?(0,n.gotoPoiPage)({id:o,showtype:u,cate:p,sug_template:A,wmid:D},I):(console.log("startTime: navigateTo",+new Date),(0,c.toSearchAndFetchData)({APP:l,routeType:"navigateTo",path:"/".concat(d.PAGES.result,"?q=").concat(i,"&search_source=").concat(this.data.source),options:this.data.options,keyword:i},I))}}}};(0,o.component)(_,o.fstComponent);
},{isPage:false,isComponent:true,currentFile:'search/components/component-before-search/before-search.js'});require("search/components/component-before-search/before-search.js");$gwx80_XC_1=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_1 || [];
function gz$gwx80_XC_1_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_1_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_1_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_1_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'stopMove'])
Z([a,[3,'filter-com'],[[2,'?:'],[[6],[[7],[3,'filters']],[3,'id']],[1,' show-filters'],[1,'']],[3,' '],[[2,'?:'],[[7],[3,'needFixed']],[1,' fixed'],[1,'']]])
Z([[2,'&&'],[[7],[3,'hasMoiveTimeFilter']],[[2,'!'],[[6],[[7],[3,'filters']],[3,'id']]]])
Z([3,'moive-date-scroll'])
Z([3,'true'])
Z([[2,'&&'],[[7],[3,'hasIntentTags']],[[2,'!'],[[6],[[7],[3,'filters']],[3,'id']]]])
Z([3,'intent-tags-scroll'])
Z(z[4])
Z([[6],[[7],[3,'filters']],[3,'id']])
Z(z[0])
Z([a,[3,'filter-block '],[[2,'?:'],[[6],[[7],[3,'filters']],[3,'isAdvancedFilter']],[1,''],[1,'flex-c']]])
Z([[6],[[7],[3,'filters']],[3,'isAdvancedFilter']])
Z([3,'filter-selector-l1 advanced-filter-sv'])
Z([1,true])
Z([a,[3,'filter-selector-l1 flex1'],[[2,'?:'],[[2,'==='],[[6],[[7],[3,'filters']],[3,'level']],[1,1]],[1,' filter-selector-only'],[1,'']]])
Z(z[13])
Z([[6],[[7],[3,'filters']],[3,'children']])
Z([3,'index'])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[2,'==='],[[6],[[7],[3,'filters']],[3,'level']],[1,2]])
Z([3,'filter-selector-l2'])
Z(z[13])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_1_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_1_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_1=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_1=true;
var x=['./search/components/component-filter/filter.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_1_1()
var hU=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var oV=_v()
_(hU,oV)
if(_oz(z,2,e,s,gg)){oV.wxVkey=1
var lY=_mz(z,'scroll-view',['class',3,'scrollX',1],[],e,s,gg)
_(oV,lY)
}
var cW=_v()
_(hU,cW)
if(_oz(z,5,e,s,gg)){cW.wxVkey=1
var aZ=_mz(z,'scroll-view',['class',6,'scrollX',1],[],e,s,gg)
_(cW,aZ)
}
var oX=_v()
_(hU,oX)
if(_oz(z,8,e,s,gg)){oX.wxVkey=1
var t1=_mz(z,'view',['catchtouchmove',9,'class',1],[],e,s,gg)
var e2=_v()
_(t1,e2)
if(_oz(z,11,e,s,gg)){e2.wxVkey=1
var b3=_mz(z,'scroll-view',['class',12,'scrollY',1],[],e,s,gg)
_(e2,b3)
}
else{e2.wxVkey=2
var x5=_mz(z,'scroll-view',['class',14,'scrollY',1],[],e,s,gg)
var o6=_v()
_(x5,o6)
var f7=function(h9,c8,o0,gg){
var oBB=_v()
_(o0,oBB)
if(_oz(z,18,h9,c8,gg)){oBB.wxVkey=1
}
oBB.wxXCkey=1
return o0
}
o6.wxXCkey=2
_2z(z,16,f7,e,s,gg,o6,'item','index','index')
_(e2,x5)
var o4=_v()
_(e2,o4)
if(_oz(z,19,e,s,gg)){o4.wxVkey=1
var lCB=_mz(z,'scroll-view',['class',20,'scrollY',1],[],e,s,gg)
_(o4,lCB)
}
o4.wxXCkey=1
o4.wxXCkey=3
}
e2.wxXCkey=1
e2.wxXCkey=3
e2.wxXCkey=3
_(oX,t1)
}
oV.wxXCkey=1
oV.wxXCkey=3
cW.wxXCkey=1
cW.wxXCkey=3
oX.wxXCkey=1
oX.wxXCkey=3
_(r,hU)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_1";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_1();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-filter/filter.wxml'] = [$gwx80_XC_1, './search/components/component-filter/filter.wxml'];else __wxAppCode__['search/components/component-filter/filter.wxml'] = $gwx80_XC_1( './search/components/component-filter/filter.wxml' );
	;__wxRoute = "search/components/component-filter/filter";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-filter/filter.js";define("search/components/component-filter/filter.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{current:{type:Array},selected:String,filters:{type:Object},needFixed:Boolean,advancedQuery:Object,intentTags:Array,checkInStr:String,checkOutStr:String,checkDays:Number,hasHotelTimeFilter:Boolean,hasIntentTags:Boolean,hasMoiveTimeFilter:Boolean,moiveTimeArray:Array},data:{},lifetimes:{created:function(){console.log("object")}},methods:{selectTab:function(e){console.log("selectTab");var t=e.currentTarget.dataset.tab,r=e.currentTarget.dataset.val,a=e.currentTarget.dataset.path||"";if(t==this.data.selected)this.triggerEvent("hidefilter",{key:t});else{this.setData({selectKey:t,selectVal:r,selectPath:a.split(",")}),this.triggerEvent("showfilter",{key:t});var i=this.data.filters.children||[];this.setFiltersL1(i,this.data.selectPath[0])}},selectL1Item:function(e){var t=e.currentTarget.dataset.id,r=this.data.filters.children||[];this.setData({"selectPath[0]":t}),this.setFiltersL1(r,t),1===this.data.filters.level&&(this.triggerEvent("selectfilter",{path:[t],key:this.data.selected,val:t,name:e.currentTarget.dataset.name}),this.triggerEvent("getSearchResultByFilter"))},selectL2Item:function(e){var t=e.currentTarget.dataset.id,r=[this.data.selectPath[0],t];this.triggerEvent("selectfilter",{path:r,key:this.data.selected,val:t,name:e.currentTarget.dataset.name}),this.triggerEvent("getSearchResultByFilter")},setFiltersL1:function(e,t){for(var r={},a=0;a<e.length;a++)if(t==e[a].id){r=e[a];break}r.children&&r.children.length||(r.children=[{text:"全部",name:r.name,id:t,always:!0}]),this.setData({filtersL1:r})},hideFilter:function(){this.triggerEvent("hidefilter",{})},advancedFilterTap:function(e){var t=e.currentTarget.dataset,r=t.key,a=t.id;this.triggerEvent("setAdvancedQuery",{key:r,id:a})},advancedFilterReset:function(){this.triggerEvent("initAdvancedFilterData",{})},advancedFilterSubmit:function(){this.triggerEvent("selectfilter",{}),this.triggerEvent("getSearchResultByFilter")},stopMove:function(){},intentTagTap:function(e){var t=e.currentTarget.dataset,r=t.query,a=t.requesttype,i=t.word;this.triggerEvent("changeIntentTagState",{word:i}),this.triggerEvent("getSearchResultByFilter",{query:r,requesttype:a})},moiveTimeTap:function(e){var t=e.currentTarget.dataset.value;this.triggerEvent("changeMoiveTimestate",{value:t}),this.triggerEvent("getSearchResultByFilter",{value:t})}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-filter/filter.js'});require("search/components/component-filter/filter.js");$gwx80_XC_2=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_2 || [];
function gz$gwx80_XC_2_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_2_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_2_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_2_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_2_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_2_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_2=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_2=true;
var x=['./search/components/component-observer/observer.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_2_1()
var tEB=_n('slot')
_(r,tEB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_2";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_2();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-observer/observer.wxml'] = [$gwx80_XC_2, './search/components/component-observer/observer.wxml'];else __wxAppCode__['search/components/component-observer/observer.wxml'] = $gwx80_XC_2( './search/components/component-observer/observer.wxml' );
	;__wxRoute = "search/components/component-observer/observer";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-observer/observer.js";define("search/components/component-observer/observer.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var t=e(require("../../utils/event"));Component({properties:{pageVersion:{type:String,value:"default"},gatherIndex:{type:Number,value:-1},itemIndex:{type:Number,value:-1},elementIndex:{type:Number,value:-1},type:{type:String,value:""},templateName:{type:String,value:""}},data:{},lifetimes:{attached:function(){this.observe()}},methods:{observe:function(){var e=this;this.observer=this.createIntersectionObserver(),this.observer.relativeToViewport({bottom:0}).observe(".observer-container",(function(r){var o=r.dataset,s=o.pageversion,a=o.type;"default"===s&&t.default.triggerResultExposed(a,r),e.observer.disconnect(),e.observer=null}))}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-observer/observer.js'});require("search/components/component-observer/observer.js");$gwx80_XC_3=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_3 || [];
function gz$gwx80_XC_3_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_3_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_3_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_3_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[7],[3,'show']],[[6],[[7],[3,'data']],[3,'promoTitleText']]])
Z([3,'onHide'])
Z([3,'promotion-container'])
Z([3,'card-container'])
Z(z[1])
Z([3,'icon-container'])
Z([3,'close-icon'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/close.png'])
Z([[6],[[7],[3,'data']],[3,'subPromoTitleText']])
Z([[2,'>'],[[6],[[6],[[7],[3,'data']],[3,'usedPromos']],[3,'length']],[1,0]])
Z([[2,'||'],[[6],[[7],[3,'data']],[3,'markTitle']],[[6],[[7],[3,'data']],[3,'markContext']]])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_3_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_3_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_3=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_3=true;
var x=['./search/components/component-promotion-toast/promotion-toast.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_3_1()
var bGB=_v()
_(r,bGB)
if(_oz(z,0,e,s,gg)){bGB.wxVkey=1
var oHB=_mz(z,'view',['catchtap',1,'class',1],[],e,s,gg)
var xIB=_n('view')
_rz(z,xIB,'class',3,e,s,gg)
var hMB=_mz(z,'view',['catchtap',4,'class',1],[],e,s,gg)
var oNB=_mz(z,'image',['class',6,'src',1],[],e,s,gg)
_(hMB,oNB)
_(xIB,hMB)
var oJB=_v()
_(xIB,oJB)
if(_oz(z,8,e,s,gg)){oJB.wxVkey=1
}
var fKB=_v()
_(xIB,fKB)
if(_oz(z,9,e,s,gg)){fKB.wxVkey=1
}
var cLB=_v()
_(xIB,cLB)
if(_oz(z,10,e,s,gg)){cLB.wxVkey=1
}
oJB.wxXCkey=1
fKB.wxXCkey=1
cLB.wxXCkey=1
_(oHB,xIB)
_(bGB,oHB)
}
bGB.wxXCkey=1
bGB.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_3";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_3();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-promotion-toast/promotion-toast.wxml'] = [$gwx80_XC_3, './search/components/component-promotion-toast/promotion-toast.wxml'];else __wxAppCode__['search/components/component-promotion-toast/promotion-toast.wxml'] = $gwx80_XC_3( './search/components/component-promotion-toast/promotion-toast.wxml' );
	;__wxRoute = "search/components/component-promotion-toast/promotion-toast";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-promotion-toast/promotion-toast.js";define("search/components/component-promotion-toast/promotion-toast.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{},properties:{show:{type:Boolean,value:!1},data:{type:Object,value:{}}},data:{},methods:{onHide:function(){this.triggerEvent("onHide")}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-promotion-toast/promotion-toast.js'});require("search/components/component-promotion-toast/promotion-toast.js");$gwx80_XC_4=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_4 || [];
function gz$gwx80_XC_4_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'noop'])
Z([3,'search-bar'])
Z([3,'onNavBackIconTap'])
Z([3,'box'])
Z([3,'返回'])
Z([3,'nav_back'])
Z([3,'https://p0.meituan.net/travelcube/70f64616ac69a490607e6bbbd1c99c9a1132.png'])
Z([[7],[3,'showDelInput']])
Z([3,'onSearchBarDelete'])
Z([3,'search-del-input-container'])
Z([3,'删除输入的内容'])
Z([3,'search-del-input-icon'])
Z([3,'https://p0.meituan.net/travelcube/f0ad70a9ef62ae5708f76835c042cf241416.png'])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_4_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_4=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_4=true;
var x=['./search/components/component-search-bar/search-bar.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_4_1()
var oPB=_mz(z,'view',['catchtouchmove',0,'class',1],[],e,s,gg)
var aRB=_mz(z,'view',['bindtap',2,'class',1],[],e,s,gg)
var tSB=_mz(z,'image',['alt',4,'class',1,'src',2],[],e,s,gg)
_(aRB,tSB)
_(oPB,aRB)
var lQB=_v()
_(oPB,lQB)
if(_oz(z,7,e,s,gg)){lQB.wxVkey=1
var eTB=_mz(z,'view',['catchtap',8,'class',1],[],e,s,gg)
var bUB=_mz(z,'image',['alt',10,'class',1,'src',2],[],e,s,gg)
_(eTB,bUB)
_(lQB,eTB)
}
lQB.wxXCkey=1
lQB.wxXCkey=3
_(r,oPB)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_4";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_4();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-search-bar/search-bar.wxml'] = [$gwx80_XC_4, './search/components/component-search-bar/search-bar.wxml'];else __wxAppCode__['search/components/component-search-bar/search-bar.wxml'] = $gwx80_XC_4( './search/components/component-search-bar/search-bar.wxml' );
	;__wxRoute = "search/components/component-search-bar/search-bar";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-search-bar/search-bar.js";define("search/components/component-search-bar/search-bar.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/defineProperty"),a=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var i=a(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),r=require("../../utils/constant"),n=a(require("../../utils/api")),o=require("../../utils/index"),u={pageCid:r.BURIED_POINT_KEY.beforeSearch.cid,initiationSearchButtonMc:r.BURIED_POINT_KEY.beforeSearch.initiationSearchButtonMc,sugSearchButtonMc:r.BURIED_POINT_KEY.beforeSearch.sugSearchButtonMc};Component({properties:{placeholder:{type:String},inputValue:{type:String},focus:{type:Boolean},options:{type:Object}},data:{showDelInput:!1},methods:{onSearchBarTap:function(){var e=this.data.options.entrance,a={keyword:this.data.inputValue||this.data.placeholder||r.DEFAULT_VALUES.searchkey,searchkey:this.data.inputValue||this.data.placeholder||r.DEFAULT_VALUES.searchkey,entrance:e||1,cate_id:this.data.options.cateId||r.DEFAULT_VALUES.cateId,abtest:t({},r.AB_CONSTANT.SEARCH_PAGE_CLICK_SEARCHBAR_MC,"new")};i.default.moduleClick(r.BURIED_POINT_KEY.beforeSearch.searchBarMC,a)},onSearhBarFocus:function(e){var t=(e.detail||{}).height,a=void 0===t?0:t;this.setData({showDelInput:!!this.data.inputValue}),this.triggerEvent("onSearchBarFocused",{keybordHeight:a})},onSearhBarInput:function(e){this.setData({showDelInput:this.data.focus&&!!e.detail.value}),this.triggerEvent("onKeyInput",{value:e.detail.value})},onSearchBarConfirm:function(){this.triggerEvent("onSearchBarConfirm")},onSearchBarDelete:function(){this.setData({showDelInput:!1}),this.triggerEvent("onDelInputTap")},onNavBackIconTap:function(){this.triggerEvent("onNavBackIconTap")},onSearchBarConfirmByButton:function(){this.triggerEvent("onSearchBarConfirm"),this.onSearchBarClickMc()},onSearchBarClickMc:function(){var t=this,a={keyword:this.data.inputValue||this.data.placeholder||r.DEFAULT_VALUES.searchkey,module:"search",abtest:null};n.default.getAbtest().then((function(r){a.abtest=r.data.groupType;var n={};n[u.pageCid]=e({bid:""},a),t.data.inputValue?(n[u.pageCid].bid=u.sugSearchButtonMc,i.default.setTagWithCtx((0,o.getPageCtx)(),"group",n),i.default.moduleClick(u.sugSearchButtonMc,a)):(n[u.pageCid].bid=u.initiationSearchButtonMc,i.default.setTagWithCtx((0,o.getPageCtx)(),"group",n),i.default.moduleClick(u.initiationSearchButtonMc,a))}))}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-search-bar/search-bar.js'});require("search/components/component-search-bar/search-bar.js");$gwx80_XC_5=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_5 || [];
function gz$gwx80_XC_5_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_5_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_5_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_5_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'item'])
Z([[7],[3,'rankList']])
Z([[6],[[7],[3,'item']],[3,'title']])
Z([3,'search-rank'])
Z([a,[3,'background-image: url('],[[6],[[7],[3,'item']],[3,'bgIcon']],[3,')']])
Z([3,'title-container'])
Z([3,'icon'])
Z([3,'heightFix'])
Z([[6],[[7],[3,'item']],[3,'icon']])
Z([3,'title'])
Z(z[7])
Z([[6],[[7],[3,'item']],[3,'titleIconUrl']])
Z([3,'queryIndex'])
Z([3,'queryItem'])
Z([[6],[[7],[3,'item']],[3,'items']])
Z([3,'word'])
Z([3,'onItemTap'])
Z([a,[3,'template '],[[6],[[7],[3,'item']],[3,'template']]])
Z([[7],[3,'index']])
Z([[7],[3,'queryIndex']])
Z([[6],[[7],[3,'queryItem']],[3,'query']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'template']],[1,'template_a']])
Z([3,'tag'])
Z([3,'widthFix'])
Z([[6],[[7],[3,'queryItem']],[3,'icon']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'template']],[1,'template_b']])
Z([3,'header-image'])
Z([[6],[[7],[3,'queryItem']],[3,'bigPicture']])
Z([[6],[[7],[3,'queryItem']],[3,'belowRecsummary']])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_5_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_5_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_5=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_5=true;
var x=['./search/components/component-search-rank/search-rank.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_5_1()
var xWB=_v()
_(r,xWB)
var oXB=function(cZB,fYB,h1B,gg){
var c3B=_mz(z,'view',['class',3,'style',1],[],cZB,fYB,gg)
var o4B=_n('view')
_rz(z,o4B,'class',5,cZB,fYB,gg)
var l5B=_mz(z,'image',['class',6,'mode',1,'src',2],[],cZB,fYB,gg)
_(o4B,l5B)
var a6B=_mz(z,'image',['class',9,'mode',1,'src',2],[],cZB,fYB,gg)
_(o4B,a6B)
_(c3B,o4B)
var t7B=_v()
_(c3B,t7B)
var e8B=function(o0B,b9B,xAC,gg){
var fCC=_mz(z,'view',['bind:tap',16,'class',1,'data-card_index',2,'data-item_index',3,'data-query',4],[],o0B,b9B,gg)
var cDC=_v()
_(fCC,cDC)
if(_oz(z,21,o0B,b9B,gg)){cDC.wxVkey=1
var oFC=_mz(z,'image',['class',22,'mode',1,'src',2],[],o0B,b9B,gg)
_(cDC,oFC)
}
var hEC=_v()
_(fCC,hEC)
if(_oz(z,25,o0B,b9B,gg)){hEC.wxVkey=1
var oHC=_mz(z,'image',['class',26,'src',1],[],o0B,b9B,gg)
_(hEC,oHC)
var cGC=_v()
_(hEC,cGC)
if(_oz(z,28,o0B,b9B,gg)){cGC.wxVkey=1
}
cGC.wxXCkey=1
}
cDC.wxXCkey=1
cDC.wxXCkey=3
hEC.wxXCkey=1
hEC.wxXCkey=3
_(xAC,fCC)
return xAC
}
t7B.wxXCkey=4
_2z(z,14,e8B,cZB,fYB,gg,t7B,'queryItem','queryIndex','word')
_(h1B,c3B)
return h1B
}
xWB.wxXCkey=4
_2z(z,1,oXB,e,s,gg,xWB,'item','index','{{item.title}}')
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_5";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_5();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-search-rank/search-rank.wxml'] = [$gwx80_XC_5, './search/components/component-search-rank/search-rank.wxml'];else __wxAppCode__['search/components/component-search-rank/search-rank.wxml'] = $gwx80_XC_5( './search/components/component-search-rank/search-rank.wxml' );
	;__wxRoute = "search/components/component-search-rank/search-rank";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-search-rank/search-rank.js";define("search/components/component-search-rank/search-rank.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var r=t(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),a=require("../../utils/constant.js"),i=require("../../utils/index"),n=t(require("../../utils/wx.js")),s=a.BURIED_POINT_KEY.beforeSearch.cid;Component({properties:{rankList:{type:Array,value:[],observer:"onRankListChange"},placeholder:{type:String},inputValue:{type:String},options:{type:Object},source:{type:Number}},lifetimes:{detached:function(){this.unobserve()}},methods:{onRankListChange:function(){var e=this;setTimeout((function(){e.observe()}),100)},onItemTap:function(e){var t=e.currentTarget.dataset.query;this.onItemMc(e.currentTarget),(0,i.setHistorySearchList)({query:t,type:"default"}),n.default.navigateTo({url:"/".concat(a.PAGES.result,"?q=").concat(t,"&search_source=",29)},{pageName:a.PAGES.before,searchType:a.PERF_REPORT_CUSTOM_KEY.NAVIGATE.on_search_rank_item_tap})},getValLab:function(e){var t=this.findCardAndItem(e.dataset),r=t.card,i=t.card_index,n=t.item,s=t.item_index,o=r.gatherIndex,c=r.title,d=r.subTitle,u=n.wordtype,h=n.word,l=n.query,_=this.data.options,m=_.entrance,b=_.cateId;return{gather_index:o,card_index:i,card_title:c,card_subtitle:d,item_index:s,item_type:u,item_id:a.DEFAULT_VALUES.default,item_id_system:a.DEFAULT_VALUES.default,item_keyword:h,item_searchkey:l,keyword:this.data.inputValue||this.data.placeholder||a.DEFAULT_VALUES.searchkey,searchkey:a.DEFAULT_VALUES.searchkey,entrance:m||a.DEFAULT_VALUES.entrance,source:29,cate_id:b||a.DEFAULT_VALUES.cateId,trace:a.DEFAULT_VALUES.default}},onItemMv:function(e){var t=this.findCardAndItem(e.dataset).item;if(!t.reported){t.reported=!0;var i=this.getValLab(e);r.default.moduleView(a.BURIED_POINT_KEY.beforeSearch.searchRankMv,i,{cid:s})}},onItemMc:function(t){var n=this.getValLab(t),o={};o[s]=e({bid:a.BURIED_POINT_KEY.beforeSearch.searchRankMc},n),r.default.setTagWithCtx((0,i.getPageCtx)(),"group",o),r.default.moduleClick(a.BURIED_POINT_KEY.beforeSearch.searchRankMc,n,{cid:s})},findCardAndItem:function(e){var t=e.card_index,r=e.item_index,a=this.data.rankList[t]||{};return{card:a,card_index:t,item:a.items&&a.items[r]||{},item_index:r}},observe:function(){var e=this;this.unobserve(),this.observer=this.createIntersectionObserver({observeAll:!0}),this.observer.relativeToViewport({bottom:0}).observe(".template",(function(t){e.onItemMv(t)}))},unobserve:function(){this.observer&&(this.observer.disconnect(),this.observer=null)}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-search-rank/search-rank.js'});require("search/components/component-search-rank/search-rank.js");$gwx80_XC_6=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_6 || [];
function gz$gwx80_XC_6_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_6_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_6_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_6_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'fst-root'])
Z([3,'onTabChangeV6'])
Z([[7],[3,'currentIndexV5']])
Z([[7],[3,'tabsListV5']])
Z([3,'onSearchResultScrollV6'])
Z([3,'getMoreSearchListV6'])
Z([3,'search-result-container-v6'])
Z([3,'500'])
Z([3,'true'])
Z([[7],[3,'scrollTopV6']])
Z(z[9])
Z([3,'template-container-v6'])
Z([[7],[3,'resultListV5']])
Z([3,'index'])
Z([3,'templateIndex'])
Z([3,'templateItem'])
Z([[6],[[7],[3,'item']],[3,'items']])
Z([3,'id'])
Z([[2,'!=='],[[6],[[7],[3,'item']],[3,'id']],[1,'baoyou']])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'templateItem']],[3,'adInfo']],[[6],[[6],[[7],[3,'templateItem']],[3,'adInfo']],[3,'impressionUrl']]],[[6],[[6],[[7],[3,'templateItem']],[3,'adInfo']],[3,'clickUrl']]])
Z([[12],[[6],[[7],[3,'wxsContext']],[3,'getAdidx']],[[5],[[5],[[6],[[7],[3,'item']],[3,'strategy_trace']]],[[6],[[7],[3,'templateItem']],[3,'trace']]]])
Z([[6],[[6],[[7],[3,'templateItem']],[3,'adInfo']],[3,'clickUrl']])
Z([[6],[[6],[[7],[3,'templateItem']],[3,'adInfo']],[3,'impressionUrl']])
Z([a,[3,'global_id\x3d'],[[6],[[7],[3,'item']],[3,'queryId']],[3,'\x26ad_request_id\x3d'],[[2,'&&'],[[6],[[7],[3,'templateItem']],[3,'trace']],[[6],[[6],[[7],[3,'templateItem']],[3,'trace']],[3,'ad_request_id']]],[3,'\x26index\x3d'],z[21],[3,'\x26item_type\x3d'],[[6],[[7],[3,'templateItem']],[3,'type']],[3,'\x26item_id\x3d'],[[6],[[7],[3,'templateItem']],[3,'id']]])
Z([[6],[[7],[3,'templateItem']],[3,'feedback']])
Z([3,'width: 100%'])
Z([[9],[[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'templateItem']]],[[8],'gatherItemId',[[6],[[7],[3,'item']],[3,'id']]]],[[8],'gatherIndex',[[7],[3,'index']]]],[[8],'templateIndex',[[7],[3,'templateIndex']]]],[[8],'templateItem',[[7],[3,'templateItem']]]],[[8],'templateOptions',[[7],[3,'templateOptions']]]],[[8],'defaultAdInfoImage',[[7],[3,'defaultAdInfoImage']]]])
Z([[6],[[7],[3,'templateItem']],[3,'templateName']])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'templateItem']]],[[8],'gatherItemId',[[6],[[7],[3,'item']],[3,'id']]]],[[8],'gatherIndex',[[7],[3,'index']]]],[[8],'templateIndex',[[7],[3,'templateIndex']]]],[[8],'templateItem',[[7],[3,'templateItem']]]],[[8],'templateOptions',[[7],[3,'templateOptions']]]])
Z(z[28])
Z([3,'onElementTapV6'])
Z([3,'onItemTapV6'])
Z([3,'waterfall'])
Z(z[13])
Z(z[26])
Z([[7],[3,'showMoreLoadingV6']])
Z([[8],'text',[[7],[3,'moreLoadTextV6']]])
Z([3,'loading'])
Z([3,'onHideToast'])
Z([[7],[3,'data']])
Z([[7],[3,'showToast']])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_6_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_6_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_6=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_6=true;
var x=['./search/components/component-search-result-v6/search-result-v6.wxml','../../tpls/search-result/search-result-v6.wxml','../../tpls/search-result/common.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_6_1()
var aJC=e_[x[0]].i
_ai(aJC,x[1],e_,x[0],1,1)
_ai(aJC,x[2],e_,x[0],1,63)
var tKC=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var eLC=_mz(z,'tabs',['bind:onChangeTab',2,'currentIndex',1,'data',2],[],e,s,gg)
_(tKC,eLC)
var bMC=_mz(z,'scroll-view',['bindscroll',5,'bindscrolltolower',1,'class',2,'lowerThreshold',3,'scrollAnchoring',4,'scrollTop',5,'scrollY',6],[],e,s,gg)
var xOC=_n('view')
_rz(z,xOC,'class',12,e,s,gg)
var oPC=_v()
_(xOC,oPC)
var fQC=function(hSC,cRC,oTC,gg){
var oVC=_v()
_(oTC,oVC)
var lWC=function(tYC,aXC,eZC,gg){
var o2C=_v()
_(eZC,o2C)
if(_oz(z,19,tYC,aXC,gg)){o2C.wxVkey=1
var x3C=_v()
_(o2C,x3C)
if(_oz(z,20,tYC,aXC,gg)){x3C.wxVkey=1
var o4C=_mz(z,'midas',['adidx',21,'customClickUrl',1,'customImpressionUrl',2,'extra',3,'feedback',4,'style',5],[],tYC,aXC,gg)
var f5C=_v()
_(o4C,f5C)
var c6C=_oz(z,28,tYC,aXC,gg)
var h7C=_gd(x[0],c6C,e_,d_)
if(h7C){
var o8C=_1z(z,27,tYC,aXC,gg) || {}
var cur_globalf=gg.f
f5C.wxXCkey=3
h7C(o8C,o8C,f5C,gg)
gg.f=cur_globalf
}
else _w(c6C,x[0],1,1460)
_(x3C,o4C)
}
else{x3C.wxVkey=2
var c9C=_v()
_(x3C,c9C)
var o0C=_oz(z,30,tYC,aXC,gg)
var lAD=_gd(x[0],o0C,e_,d_)
if(lAD){
var aBD=_1z(z,29,tYC,aXC,gg) || {}
var cur_globalf=gg.f
c9C.wxXCkey=3
lAD(aBD,aBD,c9C,gg)
gg.f=cur_globalf
}
else _w(o0C,x[0],1,1724)
}
x3C.wxXCkey=1
x3C.wxXCkey=3
}
o2C.wxXCkey=1
o2C.wxXCkey=3
return eZC
}
oVC.wxXCkey=4
_2z(z,17,lWC,hSC,cRC,gg,oVC,'templateItem','templateIndex','id')
return oTC
}
oPC.wxXCkey=4
_2z(z,13,fQC,e,s,gg,oPC,'item','index','index')
var tCD=_mz(z,'waterfall',['bindonElementTap',31,'bindonItemTap',1,'class',2,'data',3,'style',4],[],e,s,gg)
_(xOC,tCD)
_(bMC,xOC)
var oNC=_v()
_(bMC,oNC)
if(_oz(z,36,e,s,gg)){oNC.wxVkey=1
var eDD=_v()
_(oNC,eDD)
var bED=_oz(z,38,e,s,gg)
var oFD=_gd(x[0],bED,e_,d_)
if(oFD){
var xGD=_1z(z,37,e,s,gg) || {}
var cur_globalf=gg.f
eDD.wxXCkey=3
oFD(xGD,xGD,eDD,gg)
gg.f=cur_globalf
}
else _w(bED,x[0],1,2121)
}
oNC.wxXCkey=1
_(tKC,bMC)
var oHD=_mz(z,'promotion-toast',['bind:onHide',39,'data',1,'show',2],[],e,s,gg)
_(tKC,oHD)
_(r,tKC)
aJC.pop()
aJC.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_6";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_6();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-search-result-v6/search-result-v6.wxml'] = [$gwx80_XC_6, './search/components/component-search-result-v6/search-result-v6.wxml'];else __wxAppCode__['search/components/component-search-result-v6/search-result-v6.wxml'] = $gwx80_XC_6( './search/components/component-search-result-v6/search-result-v6.wxml' );
	;__wxRoute = "search/components/component-search-result-v6/search-result-v6";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-search-result-v6/search-result-v6.js";define("search/components/component-search-result-v6/search-result-v6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";require("../../../@babel/runtime/helpers/Arrayincludes");var e=require("../../../@babel/runtime/helpers/regeneratorRuntime"),t=require("../../../@babel/runtime/helpers/asyncToGenerator"),a=require("../../../@babel/runtime/helpers/defineProperty"),r=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),s=Object.create?function(e,t,a,r){void 0===r&&(r=a),Object.defineProperty(e,r,{enumerable:!0,get:function(){return t[a]}})}:function(e,t,a,r){void 0===r&&(r=a),e[r]=t[a]},n=Object.create?function(e,t){Object.defineProperty(e,"default",{enumerable:!0,value:t})}:function(e,t){e.default=t},o=function(e){if(e&&e.__esModule)return e;var t={};if(null!=e)for(var a in e)"default"!==a&&Object.prototype.hasOwnProperty.call(e,a)&&s(t,e,a);return n(t,e),t},c=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var l,u=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),h=require("../../utils/index"),d=c(require("../../utils/api")),f=o(require("../../utils/constant")),m=c(require("../../behaviors/buried-point")),p=c(require("../../behaviors/promotion-toast")),g=c(require("../../behaviors/performance-horn")),L=require("../../../components/midas/emitter"),v=getApp(),S=require("../../../components/midas/midas.outlet.js"),x=f.default.METRICS_KEY.SEARCH_RESULT_V6,T={behaviors:[m.default,p.default,g.default],properties:{searchBarData:{type:Object},options:{type:Object}},data:{tabsListV5:[],currentIndexV5:0,resultListV5:[],scrollTopV6:0,showMoreLoadingV6:!1,moreLoadTextV6:"",fillRestPageV6:"",templateOptions:{elementsShowLimit:3},defaultAdInfoImage:{url:"https://p0.meituan.net/travelcube/8c2bd5754842f39db1947e3d17c351132674.png",width:22,height:13}},perfSetComponentConfig:function(){return{useCurrentSelectQuery:!0}},pageLifetimes:{show:function(){this.refreshSearchResultV6()}},lifetimes:{created:function(){this.extraData={},this.extraData.scrollTop=0,this.extraData.lastQuery={},this.extraData.lastResult=null,this.extraData.refreshAddressV6=!1,this.extraData.refreshAddressV6From=null,this.extraData.lastWaimaiAddressSelectTs=null,this.extraData.resultListCollectionCache=[],this.extraData.checkMoreLock=!1},attached:function(){this.initPosition(),this.onAppRoute()},detached:function(){}},methods:{onAppRoute:function(){var e=this;i.onAppRoute((function(t){"navigateTo"===t.openType&&"login/login-pages/subpages/entry/index"===t.path&&e.setData({scrollTopV6:e.extraData.scrollTop-40})}))},initPosition:function(){var e=v.getMenuRect(v.globalData.sysInfo||i.getSystemInfoSync()).top;this.setData({fillRestPageV6:"height: calc(100vh - ".concat(e,"px - 62rpx);")})},refreshSearchResultV6:function(){var e=this;if(this.extraData.refreshAddressV6){var t=this.getWaimaiPosCache(),a=t.waimaipos,s=t.expiration;if(a&&this.extraData.lastWaimaiAddressSelectTs!==s){this.clearResultListInCache();var n=r(r({},this.extraData.lastQuery),{},{waimaipos:a,userChooseAddress:"1",offset:0});this.triggerEvent("pageGetSearchResult",{queryObj:n,callback:function(){e.extraData.refreshAddressV6=!1,e.extraData.refreshAddressV6From=null,e.extraData.lastWaimaiAddressSelectTs=s}});try{i.setStorageSync(f.default.STORAGE_KEY.searchLocationV6,a)}catch(e){console.error("setStorageSync_search.wxloc",e)}}}},getWaimaiPosCache:function(){var e;try{var t=i.getStorageSync(f.default.STORAGE_KEY.waimaiLocation)||null;e=JSON.parse(t)}catch(t){console.error(t),e={}}var a=e||{},r=a.latitude,s=a.longitude,n=a.expiration,o=void 0===n?null:n;return{waimaipos:r&&s?"".concat(r/f.default.WM_LOCATION_TOFIXED,",").concat(s/f.default.WM_LOCATION_TOFIXED):"",expiration:o}},handleSearchResultV6:function(e,t,a){var s=this,n=+new Date;console.log("startTime: handleSearchResultV6Start",n),this.setCurrentTabIndex(t);var o=t,c=this.getTabsListV5(o),l=this.getresultListV5(o),u=this.checkNoResultV6(l),d=this.getSplitScreenresultListV6(l),f=d.firstScreen,m=d.firstScreenRestItems;this.extraData.lastQuery=e,this.extraData.lastResult=o,this.metricsSetData({tabsListV5:c,resultListV5:f,"templateOptions.elementsShowLimit":this.data.isDegraded?Number.MAX_SAFE_INTEGER:3},(function(){console.log("首屏渲染结束",Date.now()-n),i.hideToast(),s.reportV5Pv(e,o);var t=s.data.resultListV5,c=void 0===t?[]:t,l=c.length,d=c[l-1],f=d&&d.items?(0,h.setDataWithIncrement)("resultListV5[".concat(l-1,"].items"),m,d.items.length):{};s.metricsSetData(r(r({showMoreLoadingV6:!u},f),{},{"templateOptions.elementsShowLimit":Number.MAX_SAFE_INTEGER}),(function(){a&&a(),console.log("剩余屏渲染结束",Date.now()-n),s.observe()}),{key:x.rest_screen})}),{key:x.first_screen,fmp:!0,fmpParams:{key:x.FMP}})},setResultListInCache:function(e){this.extraData.resultListCollectionCache[this.data.currentIndexV5]=e},getResultListInCache:function(){return this.extraData.resultListCollectionCache[this.data.currentIndexV5]},clearResultListInCache:function(){this.extraData.resultListCollectionCache=[]},setResultListWithPreloadFromCache:function(){var e=this.getResultListInCache();e&&(v.globalData.REQUEST_SEARCHRESULT_WITH_PRELOAD=new Promise((function(t){t({data:e})})))},getSplitScreenresultListV6:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e,a=[],r=t[t.length-1];if(r&&r.items&&r.items.length>0){var s=v.globalData.sysInfo||i.getSystemInfoSync(),n=s.screenHeight,o=n>736?3:2,c=r.items,l=c.length;r.items=c.slice(0,o),a=c.slice(o),this.setData({moreLoadTextV6:l<f.default.LIMIT_NUM?f.default.NOMORE_STR:f.default.LOADING_STR})}return{firstScreen:t,firstScreenRestItems:a}},onSearchResultScrollV6:function(e){this.extraData.scrollTop=e.detail.scrollTop,S.triggerScroll()},getMoreSearchListV6:function(e){var t=this,i=arguments.length>1&&void 0!==arguments[1]?arguments[1]:{};if(this.data.moreLoadTextV6!==f.default.NOMORE_STR){var s=this.extraData,n=s.lastResult,o=s.lastQuery;if(!n||n&&n.trace&&n.trace.offset>=f.default.MAX_PAGENUM)this.setData({moreLoadTextV6:f.default.NOMORE_STR},(function(){t.moreSearchLock=!1}));else if(!this.moreSearchLock){this.moreSearchLock=!0;var c=r(r({},o),{},{limit:f.default.LIMIT_NUM,offset:Number(n.trace.offset)+Number(n.limit||f.default.LIMIT_NUM),queryId:n.queryId,realSize:n.realSize},i);this.extraData.lastQuery=c,d.default.requestSearchResult(c).then((function(e){t.extraData.lastResult=e;var r=t.data.resultListV5,i=t.getresultListV5(e);t.metricsSetData(a(a({},"resultListV5[".concat(r.length,"]"),i[0]),"moreLoadTextV6",i&&i.length>0&&i[0].items&&i[0].items.length>=f.default.LIMIT_NUM?f.default.LOADING_STR:f.default.NOMORE_STR),(function(){t.observe(),t.moreSearchLock=!1}),{key:x.search_list_V6})})).catch((function(e){e&&1401===e.code&&(t.moreSearchLock=!1),console.error("requestSearchResult error==>",e)}))}}},onTabChangeV6:function(e){var t=this,a=e.detail.id,i=this.data.tabsListV5.filter((function(e){return e.id===a}))[0]||{},s=i.index||0,n=i.feedbackMap||{},o=setInterval((function(){t.moreSearchLock||(clearInterval(o),t.setData({currentIndexV5:s,resultListV5:[],showMoreLoadingV6:!1},(function(){t.reportNavbarMc(),t.setResultListWithPreloadFromCache();var e=t.extraData.lastQuery,a=r(r({},void 0===e?{}:e),{},{q:t.data.searchBarData.inputValue,offset:0},n);t.triggerEvent("pageGetSearchResult",{queryObj:a})})))}),20)},handleItemElementTapV6:(l=t(e().mark((function t(a){var r,s,n,o,c,l,u,d;return e().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(this.checkDataReliability()){e.next=2;break}return e.abrupt("return");case 2:if(r=this.findGatherAndItem(a.currentTarget.dataset),s=r.item,n=void 0===s?{}:s,o=r.element,c=void 0===o?{}:o,!n.poiClosed){e.next=6;break}return i.showToast({title:n.poiClosedTips||f.DEFAULT_VALUES.poiClosedTips,icon:"none",duration:2e3}),e.abrupt("return");case 6:if(!c.trace||"1"!==c.trace.is_special_group){e.next=10;break}return i.navigateTo({url:c.jumperUrl}),e.abrupt("return");case 10:return e.next=12,(0,h.getJumpUrl)(n,c);case 12:l=e.sent,u=v.owl,d=l&&l!==n.jumperUrl&&l!==c.jumperUrl&&l!==f.ILLEGAL_H5_URL,console.log("拼接的跳链：",l,d),d?i.navigateTo({url:l}):(u.error&&u.error.pushError({sec_category:"Wx-jump-url-error",category:"jsError",content:"targetUrl: ".concat(l,";businessInformation:").concat(n.businessInformation,";item:").concat(n.jumperUrl,";element:").concat(c.jumperUrl)}),i.showToast({title:"抱歉，该商家小程序内不支持，请使用美团APP",icon:"none",duration:2e3}));case 17:case"end":return e.stop()}}),t,this)}))),function(e){return l.apply(this,arguments)}),onItemTapV6:function(e){"tap"!==e.type&&(e=e.detail),this.isPropagation||(this.reportItemMc(e),this.handleItemElementTapV6(e)),this.isPropagation=!1},onElementTapV6:function(e){"tap"!==e.type&&(e=e.detail),this.isPropagation=!0,this.reportElementMc(e),this.handleItemElementTapV6(e)},onSwitchSearch:function(e){if(e.currentTarget.dataset.tapable){var t=this.findGatherAndItem(e.currentTarget.dataset).item||{},a=t.feedbackMap,s=t.jumperUrl,n=void 0===s?"":s,o=((0,h.parseQueryString)(n)||{}).extention,c=void 0===o?"":o,l=(0,h.parseQueryString)("?"+c)||{},u=this.data.options,d=u.search_source,m=u.entrance,p=void 0===m?f.DEFAULT_VALUES.entrance:m,g=r(r({q:this.data.searchBarData.inputValue,entrance:p,search_source:d},a||{}),l||{}),L=(0,h.formatUrl)("/".concat(f.PAGES.result),g);this.reportTipMc(e),i.navigateTo({url:L})}},onCheckMore:function(e){var t=this,i=this.findGatherAndItem(e.currentTarget.dataset),s=i.item,n=void 0===s?{}:s,o=i.gather,c=void 0===o?{}:o,l=e.currentTarget.dataset,u=l.gatherindex,h=l.templateindex,m=this.data.resultListV5||[],p=n||{},g=p.feedbackMap,L=p.pageParam,v=this.extraData.lastQuery;m[u].items&&(m[u].items=(c.items||[]).slice(0,h)),this.setData({resultListV5:m.slice(0,u+1),moreLoadTextV6:f.default.LOADING_STR});var S=r(r(r({},v),g||{}),L||{});!this.extraData.checkMoreLock&&d.default.requestSearchResult(S).then((function(e){t.extraData.lastResult=e,t.extraData.checkMoreLock=!1;var r=t.getresultListV5(e);t.metricsSetData(a(a({},"resultListV5[".concat(m.length,"]"),r[0]),"moreLoadTextV6",r&&r.length>0&&r[0].items&&r[0].items.length>=f.default.LIMIT_NUM?f.default.LOADING_STR:f.default.NOMORE_STR),(function(){t.observe()}),{key:x.search_list_V6})})).catch((function(e){t.extraData.checkMoreLock=!1,console.error("requestSearchResult error==>",e)})),this.extraData.checkMoreLock=!0},onLookMoreElementsV6:function(e){if(this.checkDataReliability()){var t=e.currentTarget.dataset,r=t.gatherindex,i=t.templateindex,s=t.clicktype,n=this.findGatherAndItem(e.currentTarget.dataset),o=n.item,c=void 0===o?{}:o,l=n.gather,u=void 0===l?{}:l;"LookMore"===s?(this.handleItemElementTapV6(e),this.manuallyReportAdClick(c,u)):(c&&this.setData(a({},"resultListV5[".concat(r,"].items[").concat(i,"].unfolded"),!0)),this.observe()),this.reportMoreMv(e.currentTarget),this.reportMoreMc(e)}},manuallyReportAdClick:function(e,t){var a=(e&&e.adInfo||{}).clickUrl,r=t||{},i=r.strategy_trace,s=void 0===i?{}:i,n=r.queryId,o=e||{},c=o.feedback,l=o.trace,u=void 0===l?{}:l,d=o.type,f=o.id;if(a||c){var m=(0,h.getAdidx)(s,u),p="global_id=".concat(n,"&ad_request_id=").concat(u.ad_request_id,"&index=").concat(m,"&item_type=").concat(d,"&item_id=").concat(f);L&&L.sendClickPoint&&L.sendClickPoint(a||c,m,p,{env:"product",serverType:"dianping",ishttps:!0})}},onChangeWaimaiAddress:function(){var e=this.getWaimaiPosCache().expiration;this.extraData.refreshAddressV6=!0,this.extraData.refreshAddressV6From="waimai",this.extraData.lastWaimaiAddressSelectTs=e,i.navigateTo({url:f.PAGES.waimaiAddress})},isSameTabData:function(e){var t=this;return((e||{}).elements||[]).every((function(e,a){return((t.data.tabsListV5||[])[a]||{}).id===e.id}))},setCurrentTabIndex:function(e){var t=this,a=((e||{}).tab||{}).selectedIndex;this.setData({currentIndexV5:a||0},(function(){t.setResultListInCache(e)}))},getTabsListV5:function(e){var t=e.tab,a=e.trace;return this.data.tabsListV5.length>0||this.isSameTabData(t)?this.data.tabsListV5:((t||{}).elements||[]).map((function(e,t){return{text:e.title&&e.title.text||"",feedbackMap:e.feedbackMap,trace:e.trace||{},strategy_trace:a,id:e.id,name:e.title&&e.title.text||"",index:e.trace&&Number(e.trace.element_index)||t}}))},getresultListV5:function(e){var t=e.gathers,a=e.queryId,i=e.trace;return(t||[]).map((function(e){return r(r({},e),{},{strategy_trace:i,queryId:a})}))},checkNoResultV6:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=e[e.length-1]||{},a=t.items||[];return 1===a.length&&a[0]&&["bhy_funcM","noWaimaiAddress"].includes(a[0].templateName)}}};(0,u.component)(T,u.fstComponent);
},{isPage:false,isComponent:true,currentFile:'search/components/component-search-result-v6/search-result-v6.js'});require("search/components/component-search-result-v6/search-result-v6.js");$gwx80_XC_7=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_7 || [];
function gz$gwx80_XC_7_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_7_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_7_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_7_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'__fstBindCaptureTouchStart'])
Z([3,'fst-root'])
Z([3,'onTouchmove'])
Z([[7],[3,'fillRestPage']])
Z([3,'onSearchResultScroll'])
Z([3,'getMoreSearchList'])
Z([3,'search-result-container search-result-container-default'])
Z([3,'result-scroll'])
Z([3,'200'])
Z([[7],[3,'scrollTopValue']])
Z([[2,'!'],[[7],[3,'filterSelected']]])
Z([[2,'&&'],[[7],[3,'cardExtension']],[[2,'=='],[[6],[[7],[3,'cardExtension']],[3,'templateid']],[1,2]]])
Z([[8],'cardExtension',[[7],[3,'cardExtension']]])
Z([3,'search-result-moive-info'])
Z([[2,'&&'],[[7],[3,'cardExtension']],[[2,'=='],[[6],[[7],[3,'cardExtension']],[3,'templateid']],[1,3]]])
Z(z[12])
Z([3,'search-result-moive-info-list'])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'waimaiResult']],[[6],[[7],[3,'waimaiResult']],[3,'length']]],[[7],[3,'showResult']]])
Z([3,'search-result-card-wrapper'])
Z([[7],[3,'waimaiResult']])
Z([3,'index'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'itemDynamic']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'templateName']],[1,'search-correct']]])
Z([[6],[[7],[3,'item']],[3,'display']])
Z([[7],[3,'options']])
Z([[7],[3,'searchBarData']])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'index']],[1,0]],[[6],[[7],[3,'titleInfo']],[3,'show']]],[[6],[[7],[3,'titleInfo']],[3,'waimai']]])
Z([[6],[[7],[3,'titleInfo']],[3,'waimai']])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'P']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'_index',[[7],[3,'index']]]],[[8],'cardExtension',[[7],[3,'cardExtension']]]],[[8],'isDifferentCity',[[7],[3,'isDifferentCity']]]],[[8],'item',[[7],[3,'item']]]],[[8],'itemTemp',[1,'itemP']]])
Z([3,'p-tpl'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'P']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z([[2,'+'],[[7],[3,'index']],[1,1]])
Z([3,'search-result-card search-result-card-p'])
Z([[6],[[6],[[7],[3,'item']],[3,'business']],[3,'adsClickUrl']])
Z([[6],[[6],[[7],[3,'item']],[3,'business']],[3,'adsShowUrl']])
Z(z[28])
Z(z[29])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'itemDynamic']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'_index',[[7],[3,'index']]]],[[8],'cardExtension',[[7],[3,'cardExtension']]]],[[8],'isDifferentCity',[[7],[3,'isDifferentCity']]]],[[8],'item',[[7],[3,'item']]]],[[8],'itemTemp',[1,'itemDynamic']]])
Z([3,'dynamic-tpl'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'itemDynamic']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z(z[31])
Z([3,'search-result-card'])
Z(z[33])
Z(z[34])
Z(z[38])
Z(z[39])
Z([[2,'&&'],[[6],[[7],[3,'titleInfo']],[3,'show']],[[6],[[7],[3,'titleInfo']],[3,'waimaiFooter']]])
Z([[2,'&&'],[[2,'&&'],[[7],[3,'resultList']],[[6],[[7],[3,'resultList']],[3,'length']]],[[7],[3,'showResult']]])
Z(z[18])
Z([[7],[3,'resultList']])
Z(z[20])
Z(z[21])
Z(z[22])
Z(z[23])
Z(z[24])
Z([[2,'&&'],[[2,'&&'],[[2,'=='],[[7],[3,'index']],[1,0]],[[6],[[7],[3,'titleInfo']],[3,'show']]],[[6],[[7],[3,'titleInfo']],[3,'other']]])
Z(z[27])
Z(z[28])
Z(z[29])
Z(z[30])
Z(z[31])
Z(z[32])
Z(z[33])
Z(z[34])
Z(z[28])
Z(z[29])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'J']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'_index',[[7],[3,'index']]]],[[8],'cardExtension',[[7],[3,'cardExtension']]]],[[8],'isDifferentCity',[[7],[3,'isDifferentCity']]]],[[8],'item',[[7],[3,'item']]]],[[8],'itemTemp',[1,'itemJ']]])
Z([3,'j-tpl'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'J']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z(z[31])
Z(z[42])
Z(z[33])
Z(z[34])
Z(z[68])
Z(z[69])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'S']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'_index',[[7],[3,'index']]]],[[8],'cardExtension',[[7],[3,'cardExtension']]]],[[8],'isDifferentCity',[[7],[3,'isDifferentCity']]]],[[8],'item',[[7],[3,'item']]]],[[8],'itemTemp',[1,'itemS']]])
Z([3,'s-tpl'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'S']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z(z[31])
Z([3,'search-result-card search-result-card-s'])
Z(z[33])
Z(z[34])
Z(z[78])
Z(z[79])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'L']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'_index',[[7],[3,'index']]]],[[8],'cardExtension',[[7],[3,'cardExtension']]]],[[8],'isDifferentCity',[[7],[3,'isDifferentCity']]]],[[8],'item',[[7],[3,'item']]]],[[8],'itemTemp',[1,'itemL']]])
Z([3,'l-tpl'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'L']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z(z[31])
Z(z[42])
Z(z[33])
Z(z[34])
Z(z[88])
Z(z[89])
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'itemDynamic']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'templateName']],[1,'itemAM-middle']]])
Z([[9],[[9],[[9],[[9],[[9],[[8],'item',[[7],[3,'item']]],[[8],'itemTemp',[1,'itemDynamic']]],[[8],'fmtImg',[[7],[3,'fmtImg']]]],[[8],'refInfoA',[[7],[3,'refInfoA']]]],[[8],'waiMaiCardKeyword',[[7],[3,'waiMaiCardKeyword']]]],[[8],'refInfoB',[[7],[3,'refInfoB']]]])
Z([3,'waimai-card'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'B']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'_index',[[7],[3,'index']]]],[[8],'cardExtension',[[7],[3,'cardExtension']]]],[[8],'isDifferentCity',[[7],[3,'isDifferentCity']]]],[[8],'item',[[7],[3,'item']]]],[[8],'itemTemp',[1,'itemB']]])
Z([3,'b-tpl'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'B']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z(z[31])
Z(z[42])
Z(z[33])
Z(z[34])
Z(z[101])
Z(z[102])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'A']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'!=='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z([[9],[[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'_index',[[7],[3,'index']]]],[[8],'cardExtension',[[7],[3,'cardExtension']]]],[[8],'isDifferentCity',[[7],[3,'isDifferentCity']]]],[[8],'item',[[7],[3,'item']]]],[[8],'itemTemp',[1,'itemA']]])
Z([3,'a-tpl'])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'A']]],[[6],[[7],[3,'item']],[3,'business']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'business']],[3,'hasAds']],[1,'true']]])
Z(z[31])
Z(z[42])
Z(z[33])
Z(z[34])
Z(z[111])
Z(z[112])
Z([[2,'&&'],[[2,'&&'],[[2,'&&'],[[6],[[7],[3,'item']],[3,'display']],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']]],[[2,'=='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'displayTemplate']],[1,'itemDynamic']]],[[2,'==='],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'templateName']],[1,'search-suggestion']]])
Z([[2,'&&'],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'itemDynamic']],[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'itemDynamic']],[3,'deepSuggests']]])
Z([[8],'deepSuggestList',[[6],[[6],[[6],[[7],[3,'item']],[3,'display']],[3,'itemDynamic']],[3,'deepSuggests']]])
Z([3,'deep-suggest'])
Z([[6],[[7],[3,'moreSearchListData']],[3,'end']])
Z([[2,'&&'],[[7],[3,'recommendResult']],[[6],[[7],[3,'recommendResult']],[3,'length']]])
Z([[8],'recommendResult',[[7],[3,'recommendResult']]])
Z([3,'more-offer'])
Z([[2,'&&'],[[2,'!'],[[7],[3,'isLoadingResultPage']]],[[7],[3,'showResult']]])
Z([[9],[[8],'keyword',[[7],[3,'keyword']]],[[8],'recommendResult',[[7],[3,'recommendResult']]]])
Z([3,'noresult-tpl'])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_7_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_7_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_7=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_7=true;
var x=['./search/components/component-search-result/search-result.wxml','../../tpls/search-result/search-result.wxml','../../tpls/search-result/common.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_7_1()
var cJD=e_[x[0]].i
_ai(cJD,x[1],e_,x[0],1,1)
_ai(cJD,x[2],e_,x[0],1,60)
var hKD=_mz(z,'view',['capture-bind:touchstart',0,'class',1],[],e,s,gg)
var oLD=_mz(z,'view',['catch:touchmove',2,'style',1],[],e,s,gg)
var cMD=_mz(z,'scroll-view',['bindscroll',4,'bindscrolltolower',1,'class',2,'id',3,'lowerThreshold',4,'scrollTop',5,'scrollY',6],[],e,s,gg)
var oND=_v()
_(cMD,oND)
if(_oz(z,11,e,s,gg)){oND.wxVkey=1
var tQD=_v()
_(oND,tQD)
var eRD=_oz(z,13,e,s,gg)
var bSD=_gd(x[0],eRD,e_,d_)
if(bSD){
var oTD=_1z(z,12,e,s,gg) || {}
var cur_globalf=gg.f
tQD.wxXCkey=3
bSD(oTD,oTD,tQD,gg)
gg.f=cur_globalf
}
else _w(eRD,x[0],1,521)
}
else if(_oz(z,14,e,s,gg)){oND.wxVkey=2
var xUD=_v()
_(oND,xUD)
var oVD=_oz(z,16,e,s,gg)
var fWD=_gd(x[0],oVD,e_,d_)
if(fWD){
var cXD=_1z(z,15,e,s,gg) || {}
var cur_globalf=gg.f
xUD.wxXCkey=3
fWD(cXD,cXD,xUD,gg)
gg.f=cur_globalf
}
else _w(oVD,x[0],1,646)
}
var lOD=_v()
_(cMD,lOD)
if(_oz(z,17,e,s,gg)){lOD.wxVkey=1
var hYD=_n('view')
_rz(z,hYD,'class',18,e,s,gg)
var c1D=_v()
_(hYD,c1D)
var o2D=function(a4D,l3D,t5D,gg){
var b7D=_v()
_(t5D,b7D)
if(_oz(z,21,a4D,l3D,gg)){b7D.wxVkey=1
var hCE=_mz(z,'component-tips-apply',['data',22,'options',1,'searchBarData',2],[],a4D,l3D,gg)
_(b7D,hCE)
}
var o8D=_v()
_(t5D,o8D)
if(_oz(z,25,a4D,l3D,gg)){o8D.wxVkey=1
var oDE=_n('styled-text')
_rz(z,oDE,'text',26,a4D,l3D,gg)
_(o8D,oDE)
}
var x9D=_v()
_(t5D,x9D)
if(_oz(z,27,a4D,l3D,gg)){x9D.wxVkey=1
var cEE=_v()
_(x9D,cEE)
var oFE=_oz(z,29,a4D,l3D,gg)
var lGE=_gd(x[0],oFE,e_,d_)
if(lGE){
var aHE=_1z(z,28,a4D,l3D,gg) || {}
var cur_globalf=gg.f
cEE.wxXCkey=3
lGE(aHE,aHE,cEE,gg)
gg.f=cur_globalf
}
else _w(oFE,x[0],1,1558)
}
var o0D=_v()
_(t5D,o0D)
if(_oz(z,30,a4D,l3D,gg)){o0D.wxVkey=1
var tIE=_mz(z,'midas',['adidx',31,'class',1,'customClickUrl',2,'customImpressionUrl',3],[],a4D,l3D,gg)
var eJE=_v()
_(tIE,eJE)
var bKE=_oz(z,36,a4D,l3D,gg)
var oLE=_gd(x[0],bKE,e_,d_)
if(oLE){
var xME=_1z(z,35,a4D,l3D,gg) || {}
var cur_globalf=gg.f
eJE.wxXCkey=3
oLE(xME,xME,eJE,gg)
gg.f=cur_globalf
}
else _w(bKE,x[0],1,2004)
_(o0D,tIE)
}
var fAE=_v()
_(t5D,fAE)
if(_oz(z,37,a4D,l3D,gg)){fAE.wxVkey=1
var oNE=_v()
_(fAE,oNE)
var fOE=_oz(z,39,a4D,l3D,gg)
var cPE=_gd(x[0],fOE,e_,d_)
if(cPE){
var hQE=_1z(z,38,a4D,l3D,gg) || {}
var cur_globalf=gg.f
oNE.wxXCkey=3
cPE(hQE,hQE,oNE,gg)
gg.f=cur_globalf
}
else _w(fOE,x[0],1,2315)
}
var cBE=_v()
_(t5D,cBE)
if(_oz(z,40,a4D,l3D,gg)){cBE.wxVkey=1
var oRE=_mz(z,'midas',['adidx',41,'class',1,'customClickUrl',2,'customImpressionUrl',3],[],a4D,l3D,gg)
var cSE=_v()
_(oRE,cSE)
var oTE=_oz(z,46,a4D,l3D,gg)
var lUE=_gd(x[0],oTE,e_,d_)
if(lUE){
var aVE=_1z(z,45,a4D,l3D,gg) || {}
var cur_globalf=gg.f
cSE.wxXCkey=3
lUE(aVE,aVE,cSE,gg)
gg.f=cur_globalf
}
else _w(oTE,x[0],1,2762)
_(cBE,oRE)
}
b7D.wxXCkey=1
b7D.wxXCkey=3
o8D.wxXCkey=1
o8D.wxXCkey=3
x9D.wxXCkey=1
o0D.wxXCkey=1
o0D.wxXCkey=3
fAE.wxXCkey=1
cBE.wxXCkey=1
cBE.wxXCkey=3
return t5D
}
c1D.wxXCkey=4
_2z(z,19,o2D,e,s,gg,c1D,'item','index','index')
var oZD=_v()
_(hYD,oZD)
if(_oz(z,47,e,s,gg)){oZD.wxVkey=1
}
oZD.wxXCkey=1
_(lOD,hYD)
}
var aPD=_v()
_(cMD,aPD)
if(_oz(z,48,e,s,gg)){aPD.wxVkey=1
var tWE=_n('view')
_rz(z,tWE,'class',49,e,s,gg)
var bYE=_v()
_(tWE,bYE)
var oZE=function(o2E,x1E,f3E,gg){
var h5E=_v()
_(f3E,h5E)
if(_oz(z,52,o2E,x1E,gg)){h5E.wxVkey=1
var cKF=_mz(z,'component-tips-apply',['data',53,'options',1,'searchBarData',2],[],o2E,x1E,gg)
_(h5E,cKF)
}
var o6E=_v()
_(f3E,o6E)
if(_oz(z,56,o2E,x1E,gg)){o6E.wxVkey=1
}
var c7E=_v()
_(f3E,c7E)
if(_oz(z,57,o2E,x1E,gg)){c7E.wxVkey=1
var oLF=_v()
_(c7E,oLF)
var lMF=_oz(z,59,o2E,x1E,gg)
var aNF=_gd(x[0],lMF,e_,d_)
if(aNF){
var tOF=_1z(z,58,o2E,x1E,gg) || {}
var cur_globalf=gg.f
oLF.wxXCkey=3
aNF(tOF,tOF,oLF,gg)
gg.f=cur_globalf
}
else _w(lMF,x[0],1,3801)
}
var o8E=_v()
_(f3E,o8E)
if(_oz(z,60,o2E,x1E,gg)){o8E.wxVkey=1
var ePF=_mz(z,'midas',['adidx',61,'class',1,'customClickUrl',2,'customImpressionUrl',3],[],o2E,x1E,gg)
var bQF=_v()
_(ePF,bQF)
var oRF=_oz(z,66,o2E,x1E,gg)
var xSF=_gd(x[0],oRF,e_,d_)
if(xSF){
var oTF=_1z(z,65,o2E,x1E,gg) || {}
var cur_globalf=gg.f
bQF.wxXCkey=3
xSF(oTF,oTF,bQF,gg)
gg.f=cur_globalf
}
else _w(oRF,x[0],1,4247)
_(o8E,ePF)
}
var l9E=_v()
_(f3E,l9E)
if(_oz(z,67,o2E,x1E,gg)){l9E.wxVkey=1
var fUF=_v()
_(l9E,fUF)
var cVF=_oz(z,69,o2E,x1E,gg)
var hWF=_gd(x[0],cVF,e_,d_)
if(hWF){
var oXF=_1z(z,68,o2E,x1E,gg) || {}
var cur_globalf=gg.f
fUF.wxXCkey=3
hWF(oXF,oXF,fUF,gg)
gg.f=cur_globalf
}
else _w(cVF,x[0],1,4548)
}
var a0E=_v()
_(f3E,a0E)
if(_oz(z,70,o2E,x1E,gg)){a0E.wxVkey=1
var cYF=_mz(z,'midas',['adidx',71,'class',1,'customClickUrl',2,'customImpressionUrl',3],[],o2E,x1E,gg)
var oZF=_v()
_(cYF,oZF)
var l1F=_oz(z,76,o2E,x1E,gg)
var a2F=_gd(x[0],l1F,e_,d_)
if(a2F){
var t3F=_1z(z,75,o2E,x1E,gg) || {}
var cur_globalf=gg.f
oZF.wxXCkey=3
a2F(t3F,t3F,oZF,gg)
gg.f=cur_globalf
}
else _w(l1F,x[0],1,4973)
_(a0E,cYF)
}
var tAF=_v()
_(f3E,tAF)
if(_oz(z,77,o2E,x1E,gg)){tAF.wxVkey=1
var e4F=_v()
_(tAF,e4F)
var b5F=_oz(z,79,o2E,x1E,gg)
var o6F=_gd(x[0],b5F,e_,d_)
if(o6F){
var x7F=_1z(z,78,o2E,x1E,gg) || {}
var cur_globalf=gg.f
e4F.wxXCkey=3
o6F(x7F,x7F,e4F,gg)
gg.f=cur_globalf
}
else _w(b5F,x[0],1,5295)
}
var eBF=_v()
_(f3E,eBF)
if(_oz(z,80,o2E,x1E,gg)){eBF.wxVkey=1
var o8F=_mz(z,'midas',['adidx',81,'class',1,'customClickUrl',2,'customImpressionUrl',3],[],o2E,x1E,gg)
var f9F=_v()
_(o8F,f9F)
var c0F=_oz(z,86,o2E,x1E,gg)
var hAG=_gd(x[0],c0F,e_,d_)
if(hAG){
var oBG=_1z(z,85,o2E,x1E,gg) || {}
var cur_globalf=gg.f
f9F.wxXCkey=3
hAG(oBG,oBG,f9F,gg)
gg.f=cur_globalf
}
else _w(c0F,x[0],1,5741)
_(eBF,o8F)
}
var bCF=_v()
_(f3E,bCF)
if(_oz(z,87,o2E,x1E,gg)){bCF.wxVkey=1
var cCG=_v()
_(bCF,cCG)
var oDG=_oz(z,89,o2E,x1E,gg)
var lEG=_gd(x[0],oDG,e_,d_)
if(lEG){
var aFG=_1z(z,88,o2E,x1E,gg) || {}
var cur_globalf=gg.f
cCG.wxXCkey=3
lEG(aFG,aFG,cCG,gg)
gg.f=cur_globalf
}
else _w(oDG,x[0],1,6042)
}
var oDF=_v()
_(f3E,oDF)
if(_oz(z,90,o2E,x1E,gg)){oDF.wxVkey=1
var tGG=_mz(z,'midas',['adidx',91,'class',1,'customClickUrl',2,'customImpressionUrl',3],[],o2E,x1E,gg)
var eHG=_v()
_(tGG,eHG)
var bIG=_oz(z,96,o2E,x1E,gg)
var oJG=_gd(x[0],bIG,e_,d_)
if(oJG){
var xKG=_1z(z,95,o2E,x1E,gg) || {}
var cur_globalf=gg.f
eHG.wxXCkey=3
oJG(xKG,xKG,eHG,gg)
gg.f=cur_globalf
}
else _w(bIG,x[0],1,6467)
_(oDF,tGG)
}
var xEF=_v()
_(f3E,xEF)
if(_oz(z,97,o2E,x1E,gg)){xEF.wxVkey=1
var oLG=_v()
_(xEF,oLG)
var fMG=_oz(z,99,o2E,x1E,gg)
var cNG=_gd(x[0],fMG,e_,d_)
if(cNG){
var hOG=_1z(z,98,o2E,x1E,gg) || {}
var cur_globalf=gg.f
oLG.wxXCkey=3
cNG(hOG,hOG,oLG,gg)
gg.f=cur_globalf
}
else _w(fMG,x[0],1,6758)
}
var oFF=_v()
_(f3E,oFF)
if(_oz(z,100,o2E,x1E,gg)){oFF.wxVkey=1
var oPG=_v()
_(oFF,oPG)
var cQG=_oz(z,102,o2E,x1E,gg)
var oRG=_gd(x[0],cQG,e_,d_)
if(oRG){
var lSG=_1z(z,101,o2E,x1E,gg) || {}
var cur_globalf=gg.f
oPG.wxXCkey=3
oRG(lSG,lSG,oPG,gg)
gg.f=cur_globalf
}
else _w(cQG,x[0],1,7061)
}
var fGF=_v()
_(f3E,fGF)
if(_oz(z,103,o2E,x1E,gg)){fGF.wxVkey=1
var aTG=_mz(z,'midas',['adidx',104,'class',1,'customClickUrl',2,'customImpressionUrl',3],[],o2E,x1E,gg)
var tUG=_v()
_(aTG,tUG)
var eVG=_oz(z,109,o2E,x1E,gg)
var bWG=_gd(x[0],eVG,e_,d_)
if(bWG){
var oXG=_1z(z,108,o2E,x1E,gg) || {}
var cur_globalf=gg.f
tUG.wxXCkey=3
bWG(oXG,oXG,tUG,gg)
gg.f=cur_globalf
}
else _w(eVG,x[0],1,7486)
_(fGF,aTG)
}
var cHF=_v()
_(f3E,cHF)
if(_oz(z,110,o2E,x1E,gg)){cHF.wxVkey=1
var xYG=_v()
_(cHF,xYG)
var oZG=_oz(z,112,o2E,x1E,gg)
var f1G=_gd(x[0],oZG,e_,d_)
if(f1G){
var c2G=_1z(z,111,o2E,x1E,gg) || {}
var cur_globalf=gg.f
xYG.wxXCkey=3
f1G(c2G,c2G,xYG,gg)
gg.f=cur_globalf
}
else _w(oZG,x[0],1,7787)
}
var hIF=_v()
_(f3E,hIF)
if(_oz(z,113,o2E,x1E,gg)){hIF.wxVkey=1
var h3G=_mz(z,'midas',['adidx',114,'class',1,'customClickUrl',2,'customImpressionUrl',3],[],o2E,x1E,gg)
var o4G=_v()
_(h3G,o4G)
var c5G=_oz(z,119,o2E,x1E,gg)
var o6G=_gd(x[0],c5G,e_,d_)
if(o6G){
var l7G=_1z(z,118,o2E,x1E,gg) || {}
var cur_globalf=gg.f
o4G.wxXCkey=3
o6G(l7G,l7G,o4G,gg)
gg.f=cur_globalf
}
else _w(c5G,x[0],1,8212)
_(hIF,h3G)
}
var oJF=_v()
_(f3E,oJF)
if(_oz(z,120,o2E,x1E,gg)){oJF.wxVkey=1
var a8G=_v()
_(oJF,a8G)
if(_oz(z,121,o2E,x1E,gg)){a8G.wxVkey=1
var t9G=_v()
_(a8G,t9G)
var e0G=_oz(z,123,o2E,x1E,gg)
var bAH=_gd(x[0],e0G,e_,d_)
if(bAH){
var oBH=_1z(z,122,o2E,x1E,gg) || {}
var cur_globalf=gg.f
t9G.wxXCkey=3
bAH(oBH,oBH,t9G,gg)
gg.f=cur_globalf
}
else _w(e0G,x[0],1,8578)
}
a8G.wxXCkey=1
}
h5E.wxXCkey=1
h5E.wxXCkey=3
o6E.wxXCkey=1
c7E.wxXCkey=1
o8E.wxXCkey=1
o8E.wxXCkey=3
l9E.wxXCkey=1
a0E.wxXCkey=1
a0E.wxXCkey=3
tAF.wxXCkey=1
eBF.wxXCkey=1
eBF.wxXCkey=3
bCF.wxXCkey=1
oDF.wxXCkey=1
oDF.wxXCkey=3
xEF.wxXCkey=1
oFF.wxXCkey=1
fGF.wxXCkey=1
fGF.wxXCkey=3
cHF.wxXCkey=1
hIF.wxXCkey=1
hIF.wxXCkey=3
oJF.wxXCkey=1
return f3E
}
bYE.wxXCkey=4
_2z(z,50,oZE,e,s,gg,bYE,'item','index','index')
var eXE=_v()
_(tWE,eXE)
if(_oz(z,124,e,s,gg)){eXE.wxVkey=1
var xCH=_v()
_(eXE,xCH)
if(_oz(z,125,e,s,gg)){xCH.wxVkey=1
var oDH=_v()
_(xCH,oDH)
var fEH=_oz(z,127,e,s,gg)
var cFH=_gd(x[0],fEH,e_,d_)
if(cFH){
var hGH=_1z(z,126,e,s,gg) || {}
var cur_globalf=gg.f
oDH.wxXCkey=3
cFH(hGH,hGH,oDH,gg)
gg.f=cur_globalf
}
else _w(fEH,x[0],1,8828)
}
xCH.wxXCkey=1
}
else{eXE.wxVkey=2
}
eXE.wxXCkey=1
_(aPD,tWE)
}
else if(_oz(z,128,e,s,gg)){aPD.wxVkey=2
var oHH=_v()
_(aPD,oHH)
var cIH=_oz(z,130,e,s,gg)
var oJH=_gd(x[0],cIH,e_,d_)
if(oJH){
var lKH=_1z(z,129,e,s,gg) || {}
var cur_globalf=gg.f
oHH.wxXCkey=3
oJH(lKH,lKH,oHH,gg)
gg.f=cur_globalf
}
else _w(cIH,x[0],1,9206)
}
oND.wxXCkey=1
lOD.wxXCkey=1
lOD.wxXCkey=3
aPD.wxXCkey=1
aPD.wxXCkey=3
_(oLD,cMD)
_(hKD,oLD)
_(r,hKD)
cJD.pop()
cJD.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1],x[2]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_7";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_7();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-search-result/search-result.wxml'] = [$gwx80_XC_7, './search/components/component-search-result/search-result.wxml'];else __wxAppCode__['search/components/component-search-result/search-result.wxml'] = $gwx80_XC_7( './search/components/component-search-result/search-result.wxml' );
	;__wxRoute = "search/components/component-search-result/search-result";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-search-result/search-result.js";define("search/components/component-search-result/search-result.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/objectSpread2"),t=require("../../../@babel/runtime/helpers/toConsumableArray"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),i=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var r=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),s=require("../../utils/constant"),o=i(require("../../utils/api")),n=require("../../utils/index"),l=i(require("./behaviors/filter")),c=i(require("./behaviors/buried-point")),d=require("../../../components/midas/midas.outlet.js"),u=!1,h={behaviors:[l.default,c.default],properties:{keyword:{type:String,observer:function(e){this.setData({waiMaiCardKeyword:e.split("外卖")[0]})}},fillRestPage:{type:String,value:""},searchBarData:{type:Object},isLoadingResultPage:{type:Boolean},deepSuggestList:{type:Array},queryPramas:{type:Object},options:{type:Object}},data:{filterData:t(s.FILTER_DATA.defaultFilterData),filterList:{},advancedQuery:{},hasMoiveTimeFilter:!1,resultList:[],waimaiResult:[],titleInfo:{},filterSelected:"",distance:0,isFilterNoresult:!1,cardExtension:{},recommendResult:[],dynamicTopExtension:[],intentTags:[],hasHotelTimeFilter:!1,moreSearchListData:{},needFixed:!1,moiveTimeArray:[],resultWrapperPaddingTop:0,scrollTopValue:0,isDifferentCity:!0,refInfoA:[],fmtImg:"",waiMaiCardKeyword:"",showResult:!0},perfSetComponentConfig:function(){return{useCurrentSelectQuery:!0}},lifetimes:{created:function(){this.offset=0,this.limit=s.LIMIT_NUM,this.cityInfo={},this.cateData={},this.areaData={},this.oCateData={},this.oAreaData={},this.sortData=s.FILTER_DATA.defaultSortData,this.foodFilterData=s.FILTER_DATA.defaultFoodFilterData,this.hotelFilterData=s.FILTER_DATA.defaultHotelFilterData,this.wholeDataTrace={},this.ts=Date.now(),this.extraData={},this.extraData.scrollTop=0,this.subscribeMv()},attached:function(){this.onAppRoute()},detached:function(){this.unSubscribeMv()}},pageLifetimes:{show:function(){this.subscribeMv()}},methods:{onAppRoute:function(){var e=this;a.onAppRoute((function(t){"navigateTo"===t.openType&&"login/login-pages/subpages/entry/index"===t.path&&e.setData({scrollTopValue:e.extraData.scrollTop-40})}))},onTouchmove:function(){},handleSearchResult:function(t,i,r){var o=+new Date;console.log("startTime: handleSearchResultStart",o);var l=i,c=this;c.resetFilter(),c.checkWaiMaiCard(l),c.searchkey=l.queryCorrector&&l.queryCorrector.correctedQuery,c.wholeDataTrace=l.wholeData&&l.wholeData.trace||{},c.reportPv(),c.hasCardExtension=!(!l||!l.cardExtension||2!=l.cardExtension.templateid&&3!=l.cardExtension.templateid),c.data.hasMoiveTimeFilter=!!(l&&l.extraInfoCinema&&l.extraInfoCinema.date_array&&l.extraInfoCinema.date_array.length),c.cateData=c._filterHasData(c.oCateData),c.areaData=c._filterHasData(c.oAreaData),c.data.hasIntentTags=!1,c.correctedQuery=c.searchkey||t.q;var d=l&&l.recommendResult;c.addPayTag(d),c.offset=0,c.positionInfo=l&&l.positionInfo||{};var u=this.getSplitScreenResultList(l&&l.searchResult,l&&l.waimaiResult),h=u.firstScreenResultList,p=u.restScreenResultList,m=u.firstScreenWaimaiResult,g=u.restScreenWaimaiResult;c.metricsSetData({resultList:h,waimaiResult:m,dynamicTopExtension:l&&l.dynamicTopExtension||[],titleInfo:l&&l.titleInfo||{},cardExtension:l&&l.cardExtension||{},recommendResult:l&&l.recommendResult||[],moreSearchListData:c.dealWithmoreSearchListData(l&&l.searchResult),isFilterNoresult:!1,isLoadingResultPage:!1,needFixed:!c.hasCardExtension,moiveTimeArray:c.data.hasMoiveTimeFilter?l&&l.extraInfoCinema.fmt_date_array:[],hasMoiveTimeFilter:c.data.hasMoiveTimeFilter,intentTags:[],hasIntentTags:c.data.hasIntentTags},(function(){var t=+new Date;console.log("startTime: handleSearchResultEnd",t),console.log("startTime: setData",t-o),a.hideToast(),r&&r();var i=h.length>0?(0,n.setDataWithIncrement)("resultList",p,h.length):{},d=m.length>0?(0,n.setDataWithIncrement)("waimaiResult",g,m.length):{};c.metricsSetData(e(e({},i),d),(function(){l&&!l.error&&(l.searchResult&&0===l.searchResult.length||(l.cardExtension&&2==l.cardExtension.templateid?a.createSelectorQuery().select("#searchResultMoiveInfo").boundingClientRect((function(e){c.filterFixScrollTop=e.height})).exec():l.cardExtension&&3==l.cardExtension.templateid?a.createSelectorQuery().select("#searchResultMoiveInfoList").boundingClientRect((function(e){c.filterFixScrollTop=e.height})).exec():c.filterFixScrollTop=0))}),{key:s.METRICS_KEY.SEARCH_RESULT.rest_screen})}),{key:s.METRICS_KEY.SEARCH_RESULT.first_screen,fmp:!0,fmpParams:{key:s.METRICS_KEY.SEARCH_RESULT.FMP}}),a.hideNavigationBarLoading(),a.hideToast(),c.setResultWrapperPaddingTop()},getSplitScreenResultList:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:[],a=s.LIMIT_NUM,i=e.slice(0,a),r=e.slice(a,e.length),o=t.slice(0,a),n=t.slice(a,t.length);return{firstScreenResultList:i,restScreenResultList:r,firstScreenWaimaiResult:o,restScreenWaimaiResult:n}},setResultWrapperPaddingTop:function(){var e=this.data,t=e.resultList,a=e.isFilterNoresult,i=e.hasIntentTags,r=e.hasMoiveTimeFilter,s=0;(t&&t.length||a)&&(s+=80),i&&(s+=100),r&&(s+=95),this.setData({resultWrapperPaddingTop:s})},getWaiMaiResult:function(){var e=this.data.keyword+"外卖",t=this.data.options.search_source,i="/".concat(s.PAGES.result,"?q=").concat(e,"&search_source=").concat(t);a.navigateTo({url:i}),(0,n.setHistorySearchList)({query:e})},getMoreSearchList:function(){var e=this;if(this.data){var t=this,i=this.offset,r=this.limit,n=this.data,l=n.moreSearchListData,c=n.resultList;if(!l.end&&!u){u=!0;var d={offset:i+r};console.log("queryPramas------\x3e",this.data.queryPramas),d=Object.assign(d,this.data.queryPramas),a.showNavigationBarLoading(),o.default.requestSearchResult(d).then((function(o){t.checkWaiMaiCard(o,i+r),a.hideNavigationBarLoading(),t.offset=d.offset,t.metricsSetData({resultList:c.concat(o.searchResult),isResultPage:!0,moreSearchListData:t.dealWithmoreSearchListData(o.searchResult,!0)},(function(){setTimeout((function(){u=!1}),100),t.setHotelTitle(t.data.resultList)}),{key:s.METRICS_KEY.SEARCH_RESULT.get_more_search_list}),e.addPayTag(e.data.resultList)})).catch((function(e){e&&1401===e.code&&(u=!1,l.end=!1),console.error("requestSearchResult error==>",e)}))}}},setHotelTitle:function(){for(var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:[],t=0;t<e.length;t++){var a=e[t]||{};if("hotel"===a.wrapTpl){a.title=a.title.replace(/（/g,"("),a.title=a.title.replace(/）/g,")"),a.title.length>29?(a.title=a.title.substring(0,29),a.title+="..."):a.title.length>12&&a.title.length<18&&(a.title=a.title.substring(0,12),a.title+="...");var i=e[t].historyCouponCount/100;i>100?a.countStr="10000+消费":i>10?a.countStr=parseInt(String(i/10))+"000+消费":i<=10&&(a.countStr=e[t].historyCouponCount+"消费"),a.posdescr||a.areaname&&a.distance&&(a.posdescr="".concat(a.areaname,"，距我直线").concat(a.distance)),a.avgscore?a.avgscorestr=a.avgscore.toFixed(1):a.avgscorestr="","经济酒店"===a.backCateName&&(a.backCateName="经济型")}else"travel"===a.wrapTpl&&(a.historyCouponCount>=1e4?a.countStr=Math.round(a.historyCouponCount/1e4*10)/10+"万人消费":a.countStr=a.historyCouponCount+"人消费")}},dealWithmoreSearchListData:function(e,t){var a=this.data.moreSearchListData||{};return e&&e.length<this.limit?(a.end=!0,a.text=s.NOMORE_STR):e&&e.length<this.limit&&!t?setTimeout(this.getMoreSearchList):(a.end=!1,a.text=s.LOADING_STR),a},checkWaiMaiCard:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{},t=arguments.length>1&&void 0!==arguments[1]?arguments[1]:0,a=(e.searchResult||[]).findIndex((function(e){return e.display&&"itemDynamic"===e.display.displayTemplate&&"itemAM-middle"===e.display.templateName}));if(-1!==a){var i=e.searchResult[a];this.waiMaiCard={},this.waiMaiCard.trace=i.business.trace,this.waiMaiCard.index=a+t,this.hasWaiMaiCard=!0,this.WaiMaiCardUnReported=!0,this.setData({refInfoA:i.display.itemDynamic.refInfoA.split(this.data.queryPramas.q),fmtImg:(0,n.formatImgURI)(i.display.itemDynamic.imageUrl,{w:268,h:268})})}},addPayTag:function(e){e&&e.length&&e.filter((function(e){e.isFood=e.cate&&e.cate.length&&1==e.cate[0];var t=e.dangleAbstracts&&e.dangleAbstracts.filter((function(e){return"pay"===e.type}))[0];t&&(e.pay={business:t.business,message:t.message})}))},onSearchResultScroll:function(e){this.extraData.scrollTop=e.detail.scrollTop,Date.now()-this.ts<200||(this.ts=Date.now(),d.triggerScroll(),this.hasCardExtension&&(e.detail.scrollTop>this.filterFixScrollTop?this.setData({needFixed:!0}):this.setData({needFixed:!1})))},onLabelTap:function(e){var t=e.currentTarget.dataset.item,i=t.query,r=t.icon,o=t.poiid,l=t.showtype,c=t.cate,d="/".concat(s.PAGES.result,"?q=").concat(i,"&search_source=7");a.navigateTo({url:d}),(0,n.setHistorySearchList)({query:i,icon:r,poiid:o,showtype:l,cate:c,type:"default"})},onCardTap:function(e){var t=this,i=e.currentTarget.dataset.templateindex,r=this.getItemElement(e.currentTarget.dataset),o=r.item,l=r.element,c=o.id,d=o.business,u=o.cardExtension,h=o.cate,p=o.display,m=o.poiClosed,g=o.poiClosedTips,f=l.dealId,T=u&&2==u.templateid?u.movieid:"",y=h&&h[0],v=d||{},S=v.id,D=v.showType,R=v.wmPoiId,x=v.sgPoi,C=v.maicaiPoi,I=v.maicaiPoiId,w=v.iUrl,L=(p||{}).displayTemplate;(0,n.getPoiPageUrl)({index:i,id:S||c,showtype:D,cate:y,movieid:T,wmid:R,displaytemplate:L,sgpoi:x,spuid:f,maicaipoi:C,maicaipoiid:I,iUrl:w}).then((function(i){var r=i.url;i.wmNative;f?t.reportElementMc(e):t.reportItemMc(e,r),m?a.showToast({title:g||s.DEFAULT_VALUES.poiClosedTips,icon:"none",duration:2e3}):a.navigateTo({url:r})})).catch((function(e){console.error("getPoiPageUrl error==>",e)}))},onDealTap:function(e){var t=this.getItemElement(e.currentTarget.dataset),i=t.item,r=t.element,s=i.id,o=i.cardExtension,l=i.showType,c=i.cate,d=i.business,u=r.id,h=r.dealId,p=r.type,m=d&&d.showType||l||"",g=d&&d.id||s||"",f=h||u||"",T=c&&c[0],y=o&&2==o.templateid?o.movieid:"",v=d&&d.dealBusiness||{};if(this.reportElementMc(e),"pay"===p)a.navigateTo({url:"/index/pages/poi/poi?id=".concat(g,"&showtype=").concat(m)});else if("travel"===m)(0,n.gotoPoiPage)({id:g,showtype:m,cate:T,movieid:y});else{var S="";S="food"===m?"/food/pages/mt/deal/deal?dealId=".concat(f).concat(g?"&prePoiId="+g:""):"cinema"===m?"/movie/pages/goods/buy?dealId=".concat(f,"&poiId=").concat(g):this.getDzDealUrl({id:f,poiid:g,dealbusiness:v}),console.log("下挂跳转链接：",S),a.navigateTo({url:S})}},getDzDealUrl:function(e){var t=e.id,a=e.poiid,i=e.dealbusiness,r=i&&i[t]||{},s=(0,n.parseQueryString)(r.iUrl).sputypeofurl;if(r.trace&&"dzspu"===r.trace.type){if(s&&"1081"===s){var o=encodeURIComponent("https://i.meituan.com/node/card/html/timecard/index.html?productId=".concat(t).concat(a?"&shopId="+a:"","&product=mtwxapp"));return"/index/pages/h5/h5?f_token=1&weburl=".concat(o)}if(s&&"850"===s){var l=encodeURIComponent("https://g.dianping.com/fuse/HktMNFLCM?productid=".concat(t,"&shopid=").concat(a,"&product=mtwxapp"));return"/index/pages/h5/h5?f_token=1&weburl=".concat(l)}}return"/gc/pages/deal/dealdetail/dealdetail?nsrc=5&dealid=".concat(t).concat(a?"&shopid="+a:"")},onBuyTap:function(e){var t=e.currentTarget.dataset,i=t.poiid,r=t.showtype;a.navigateTo({url:"/index/pages/poi/poi?id=".concat(i,"&showtype=").concat(r)})},onToggleDealTap:function(e){var t=this.data,a=t.resultList,i=t.recommendResult,r=e.currentTarget.dataset.id;a=a||[],i=i||[];for(var s=0;s<a.length;s++)if(a[s]&&a[s].business&&a[s].business.id==r){a[s].showMoreDeal=!a[s].showMoreDeal;break}for(var o=0;o<i.length;o++)if(i[o]&&a[o].bunisess&&i[o].business.id===r){i[o].showMoreDeal=!i[o].showMoreDeal;break}this.setData({resultList:a,recommendResult:i})},goWaiMai:function(){this.reportWaimaiCardMc(),this.getWaiMaiResult()}}};(0,r.component)(h,r.fstComponent);
},{isPage:false,isComponent:true,currentFile:'search/components/component-search-result/search-result.js'});require("search/components/component-search-result/search-result.js");$gwx80_XC_8=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_8 || [];
function gz$gwx80_XC_8_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'nodes']])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_8_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_8=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_8=true;
var x=['./search/components/component-styled-text/styled-text.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_8_1()
var tMH=_v()
_(r,tMH)
if(_oz(z,0,e,s,gg)){tMH.wxVkey=1
}
tMH.wxXCkey=1
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_8";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_8();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-styled-text/styled-text.wxml'] = [$gwx80_XC_8, './search/components/component-styled-text/styled-text.wxml'];else __wxAppCode__['search/components/component-styled-text/styled-text.wxml'] = $gwx80_XC_8( './search/components/component-styled-text/styled-text.wxml' );
	;__wxRoute = "search/components/component-styled-text/styled-text";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-styled-text/styled-text.js";define("search/components/component-styled-text/styled-text.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),e=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var r=e(require("../../utils/html-parser")),n=require("../../utils/constant"),i=require("../../utils/index"),a=e(require("../../behaviors/behavior-os"));Component({behaviors:[a.default],options:{styleIsolation:"apply-shared"},properties:{text:{type:String,observer:function(t){var e=this.transformRichText(t);this.setData({nodes:e})}},maxLength:{type:Number,value:9999},mode:{type:String,value:"default"},lines:{type:Number,value:0},lineHeight:{type:String,value:""}},data:{nodes:[],style:""},lifetimes:{attached:function(){this.data.lines>0&&this.setData({style:this.data.style+"display: -webkit-box;-webkit-box-orient: vertical;-webkit-line-clamp: ".concat(this.data.lines,";overflow: hidden;word-break: break-all;")}),this.data.lineHeight&&this.setData({style:this.data.style+"line-height:".concat(this.data.lineHeight,";")})}},methods:{transformRichText:function(t){var e=this,n=0,a="",s=this;return(0,r.default)(t,{start:function(t,r){a+="<"+(0,i.convertTag)(t);for(var n="",s=0;s<r.length;s++){0===s&&(a+=' style="');var o=r[s].name;"size"===o&&(o="font-size",r[s].escaped=e.transformFontSize(r[s].escaped)),"color"===o&&(r[s].escaped=(0,i.formatColor)(r[s].escaped)),"src"===o?n+=o+'="'+r[s].escaped+'"':a+=o+":"+r[s].escaped+";",s===r.length-1&&(a+='"'+n)}a+=">"},end:function(t){a+="</"+(0,i.convertTag)(t)+">"},chars:function(t){var e=s.returnDataByOs(),r=e.maxLength,i=e.mode,o=s.getStrLen(t,i);n<r&&n+o>=r?(a+=s.getSubstring(t,r-n,i),n+=o):n>=r||(a+=t,n+=o)},comment:function(t){a+="\x3c!--"+t+"--\x3e"}}),a},transformFontSize:function(t){var e=this;return t.replace(/(dp|pt)/,"px").replace(/\d+(\.\d+)?/,(function(t){return e.rpx2px(t*n.FONT_SIZE_RATIO)}))},getByteLength:function(t){for(var e=0,r=0;r<t.length;r++){var n=t.charCodeAt(r);e+=n>255?2:n>63&&n<91?1.5:1}return e},getStrLen:function(t,e){return"byte"===e?this.getByteLength(t):t.length},getSubstring:function(t,e,r){if("byte"===r){for(var n="",i=0,a=0;a<t.length;a++){var s=t.charCodeAt(a);if(!((i+=s>255?2:s>63&&s<91?1.5:1)<=e))break;n+=t[a]}return n+(this.getByteLength(t)===e?"":"...")}return t.substring(0,e)+"..."},rpx2px:function(e){return this.windowWidth=this.windowWidth||t.getSystemInfoSync().windowWidth,e*(this.windowWidth/n.WINDOW_BASE_WIDTH)},returnDataByOs:function(){return!this.data.iOS.major||this.data.iOS.major<14?{maxLength:999,mode:"default"}:this.data}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-styled-text/styled-text.js'});require("search/components/component-styled-text/styled-text.js");$gwx80_XC_9=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_9 || [];
function gz$gwx80_XC_9_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_9_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_9_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_9_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card-container'])
Z([3,'onTitleTap'])
Z([3,'title-container'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'title-icon-left'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/bus-icon.png'])
Z([3,'title-icon-right'])
Z([3,'https://p0.meituan.net/travelcube/cf4e056ea228a7fe014daeac43f9915e711.png'])
Z([3,'address-line'])
Z([3,'selectAddress'])
Z([3,'start-address'])
Z([3,'start'])
Z([[6],[[6],[[7],[3,'startAddress']],[3,'city']],[3,'cityName']])
Z([3,'plus-icon'])
Z([3,'true'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/plus-icon.jpg'])
Z([3,'exhcangeAddress'])
Z([3,'exchange-icon-wrapper'])
Z([[7],[3,'rotateStyle']])
Z([3,'exchange-icon'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/exchange.png'])
Z(z[10])
Z([3,'end-address'])
Z([3,'arrive'])
Z([[6],[[6],[[7],[3,'arriveAddress']],[3,'city']],[3,'cityName']])
Z(z[14])
Z(z[15])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_9_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_9_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_9=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_9=true;
var x=['./search/components/component-sug-bus/bus.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_9_1()
var bOH=_n('view')
_rz(z,bOH,'class',0,e,s,gg)
var oPH=_mz(z,'view',['bindtap',1,'class',1,'data-index',2,'data-item',3],[],e,s,gg)
var xQH=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(oPH,xQH)
var oRH=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(oPH,oRH)
_(bOH,oPH)
var fSH=_n('view')
_rz(z,fSH,'class',9,e,s,gg)
var cTH=_mz(z,'view',['bindtap',10,'class',1,'data-type',2],[],e,s,gg)
var hUH=_v()
_(cTH,hUH)
if(_oz(z,13,e,s,gg)){hUH.wxVkey=1
}
else{hUH.wxVkey=2
var oVH=_mz(z,'image',['class',14,'lazyLoad',1,'src',2],[],e,s,gg)
_(hUH,oVH)
}
hUH.wxXCkey=1
hUH.wxXCkey=3
_(fSH,cTH)
var cWH=_mz(z,'view',['bindtap',17,'class',1,'style',2],[],e,s,gg)
var oXH=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(cWH,oXH)
_(fSH,cWH)
var lYH=_mz(z,'view',['bindtap',22,'class',1,'data-type',2],[],e,s,gg)
var aZH=_v()
_(lYH,aZH)
if(_oz(z,25,e,s,gg)){aZH.wxVkey=1
}
else{aZH.wxVkey=2
var t1H=_mz(z,'image',['class',26,'lazyLoad',1,'src',2],[],e,s,gg)
_(aZH,t1H)
}
aZH.wxXCkey=1
aZH.wxXCkey=3
_(fSH,lYH)
_(bOH,fSH)
_(r,bOH)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_9";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_9();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-sug-bus/bus.wxml'] = [$gwx80_XC_9, './search/components/component-sug-bus/bus.wxml'];else __wxAppCode__['search/components/component-sug-bus/bus.wxml'] = $gwx80_XC_9( './search/components/component-sug-bus/bus.wxml' );
	;__wxRoute = "search/components/component-sug-bus/bus";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-sug-bus/bus.js";define("search/components/component-sug-bus/bus.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1});Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../utils/index"),a=getApp();Component({properties:{inputValue:{type:String},item:{type:Object,value:{}},index:{type:Number}},data:{startAddress:{},arriveAddress:{},rotateStyle:"",departDate:{}},lifetimes:{created:function(){var t=getCurrentPages(),e=t[t.length-1];this.angle=0,this.pagePath="/".concat(e.route)},attached:function(){this.initAddress(),this.initDate()}},pageLifetimes:{show:function(){this.reloadAddress(),/search\/pages\/search\/search/.test(this.pagePath||"")&&(a.globalData.SEARCH_INPUTVALUE="")}},methods:{onTitleTap:function(e){a.globalData.SEARCH_INPUTVALUE=this.data.inputValue,t.navigateTo({url:"/traffic-home/pages/index/index?default=3"}),this.triggerEvent("onDynamicItemTap",e)},selectAddress:function(e){var r=e.currentTarget.dataset.type;a.globalData.SEARCH_INPUTVALUE=this.data.inputValue,t.navigateTo({url:"/bus-miniprogram/pages/city/index?&clickCityFrom=".concat("start"===r?1:0,"&historyCount=6&hotCount=15")})},exhcangeAddress:function(){this.angle-=180;var e="transform: rotate(".concat(this.angle,"deg);transition: all 250ms linear;"),a=t.getStorageSync("/bus/search-from-history")||[],r=t.getStorageSync("/bus/search-to-history")||[],s=a[0],i=r[0],o=this.data,n=o.startAddress,c=o.arriveAddress;s&&(r[0]=s),i&&(a[0]=i);try{t.setStorageSync("/bus/search-from-history",a),t.setStorageSync("/bus/search-to-history",r)}catch(t){console.error(t)}this.setData({rotateStyle:e,startAddress:c,arriveAddress:n})},selectDate:function(){var r=this;a.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var s=this.data.departDate,i="/bus-miniprogram/pages/calendar/index?avaliableDispatchDays=30&completionMonth=true&startDate=".concat(s.customDay);t.navigateTo({url:i,events:{onDateSelect:function(a){if(a.date){var s=(0,e.dateCustomFormat)((0,e.formatTime)(new Date(a.date)));try{t.setStorageSync("search/date.bus",s)}catch(t){console.error(t)}r.setData({departDate:s})}}}})},searchConfirm:function(e){if(this.checkInput()){a.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var r=this.data,s=r.startAddress,i=r.arriveAddress,o=r.departDate,n="?departureCityName=".concat(s.city.cityName,"&arrivalCityName=").concat(i.city.cityName,"&startDate=").concat(o.customDay);t.navigateTo({url:"/bus-miniprogram/pages/list/index"+n}),this.triggerEvent("onDynamicItemTap",e)}},checkInput:function(){var e=this.data,a=e.startAddress,r=e.arriveAddress,s=e.departDate;return a.city&&a.city.cityName?r.city&&r.city.cityName?r.city.cityName===a.city.cityName?(t.showToast({title:"出发和到达城市不能相同",icon:"none"}),!1):!!s.customDay||(t.showToast({title:"请选择出发日期",icon:"none"}),!1):(t.showToast({title:"请选择目的地",icon:"none"}),!1):(t.showToast({title:"请选择出发地",icon:"none"}),!1)},initAddress:function(){var a=this,r=t.getStorageSync("/bus/search-from-history")||[],s=t.getStorageSync("/bus/search-to-history")||[],i=r[0],o=s[0];i&&i.city&&i.city.cityName?this.setData({startAddress:i,arriveAddress:o||this.data.arriveAddress}):(0,e.getCityInfo)().then((function(e){if(e.city){var s={city:{cityName:e&&e.city,cityCode:""},displayName:e&&e.city,station:{stationCode:"",stationName:""}};a.setData({startAddress:s,arriveAddress:o||a.data.arriveAddress}),r.length>=6&&r.pop(),r.push(s);try{t.setStorageSync("/bus/search-from-history",r)}catch(t){console.error(t)}}})).catch((function(t){console.error("城市信息请求失败===>",t)}))},initDate:function(){var a,r=t.getStorageSync("search/date.bus")||{};a=r.customDay&&r.day?(0,e.dateCustomFormat)(r.customDay):(0,e.dateCustomFormat)(null)||{},this.setData({departDate:a})},reloadAddress:function(){var e=t.getStorageSync("/bus/search-from-history")||[],a=t.getStorageSync("/bus/search-to-history")||[];if(e.length>0){var r=e[0],s=a[0];this.setData({startAddress:r||this.data.startAddress,arriveAddress:s||this.data.arriveAddress})}}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-sug-bus/bus.js'});require("search/components/component-sug-bus/bus.js");$gwx80_XC_10=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
Z([3,'right-arrow-icon'])
Z([3,'https://p0.meituan.net/travelcube/cf4e056ea228a7fe014daeac43f9915e711.png'])
Z([3,'selectDate'])
Z([3,'date-container'])
Z(z[3])
Z(z[4])
Z([3,'selectKeyword'])
Z([3,'keyword-container'])
Z([3,'icon-container'])
Z([[6],[[7],[3,'searchKeyword']],[3,'keyword']])
Z(z[3])
Z(z[4])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_10_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_10_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_10=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_10=true;
var x=['./search/components/component-sug-hotel/hotel.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_10_1()
var b3H=_n('view')
_rz(z,b3H,'class',0,e,s,gg)
var o4H=_mz(z,'view',['bindtap',1,'class',1],[],e,s,gg)
var x5H=_mz(z,'image',['class',3,'src',1],[],e,s,gg)
_(o4H,x5H)
_(b3H,o4H)
var o6H=_mz(z,'view',['bindtap',5,'class',1],[],e,s,gg)
var f7H=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(o6H,f7H)
_(b3H,o6H)
var c8H=_mz(z,'view',['bindtap',9,'class',1],[],e,s,gg)
var h9H=_n('view')
_rz(z,h9H,'class',11,e,s,gg)
var o0H=_v()
_(h9H,o0H)
if(_oz(z,12,e,s,gg)){o0H.wxVkey=1
}
var cAI=_mz(z,'image',['class',13,'src',1],[],e,s,gg)
_(h9H,cAI)
o0H.wxXCkey=1
_(c8H,h9H)
_(b3H,c8H)
_(r,b3H)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_10";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_10();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-sug-hotel/hotel.wxml'] = [$gwx80_XC_10, './search/components/component-sug-hotel/hotel.wxml'];else __wxAppCode__['search/components/component-sug-hotel/hotel.wxml'] = $gwx80_XC_10( './search/components/component-sug-hotel/hotel.wxml' );
	;__wxRoute = "search/components/component-sug-hotel/hotel";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-sug-hotel/hotel.js";define("search/components/component-sug-hotel/hotel.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1});Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../utils/index"),a=getApp();Component({properties:{inputValue:{type:String},item:{type:Object,value:{}},index:{type:Number}},data:{cityInfo:{},checkInTime:{},checkOutTime:{},stayNights:0,searchKeyword:{}},lifetimes:{created:function(){var t=getCurrentPages(),e=t[t.length-1];this.pagePath="/".concat(e.route)},attached:function(){this.initCity(),this.initDate(),this.initKeyword()}},pageLifetimes:{show:function(){this.initCity(),this.reloadDate(),this.initKeyword(),/search\/pages\/search\/search/.test(this.pagePath||"")&&(a.globalData.SEARCH_INPUTVALUE="")}},methods:{selectCity:function(){a.globalData.SEARCH_INPUTVALUE=this.data.inputValue,t.navigateTo({url:"/mt/pages/city/city?key=hotel"})},selectDate:function(){a.globalData.SEARCH_INPUTVALUE=this.data.inputValue,t.navigateTo({url:"/hotel/pages/calendar/index?type=1"})},selectKeyword:function(){var e;a.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var i=t.getStorageSync("searchKeyword")||"{}";if("string"==typeof i)try{e=JSON.parse(i)}catch(t){e={},console.error(t)}var c={checkIn:new Date(this.data.checkInTime.customDay).getTime(),checkOut:new Date(this.data.checkOutTime.customDay).getTime(),cityId:this.data.cityInfo.id,keyword:e.keyword||"",lat:this.data.cityInfo.lat,lng:this.data.cityInfo.lng,locateCityId:a.globalData.cityId},o="";for(var n in c)o+="&".concat(n,"=").concat(c[n]);var s="/hotel/pages/suggest/index?".concat(o);t.navigateTo({url:s})},onCloseTap:function(){console.log("closeIcon"),t.removeStorage({key:"searchKeyword"}),this.setData({searchKeyword:{}})},searchConfirm:function(e){this.checkInput()&&(a.globalData.SEARCH_INPUTVALUE=this.data.inputValue,t.navigateTo({url:"/hotel/pages/list/index?frompage=suggest&isHourRoom=false"}),this.triggerEvent("onDynamicItemTap",e))},checkInput:function(){var e=this.data.cityInfo;return!(!e.name||!e.id)||(t.showToast({title:"目的地城市信息获取失败",icon:"none"}),!1)},initKeyword:function(){var e,a=t.getStorageSync("searchKeyword")||"{}";if("string"==typeof a)try{e=JSON.parse(a)}catch(t){e={},console.error(t)}this.setData({searchKeyword:e})},initCity:function(){var t=this;(0,e.getCityInfo)().then((function(e){t.setData({cityInfo:e})})).catch((function(t){console.error("城市信息获取失败===>",t)}))},initDate:function(){var a,i,c,o,n=new Date((0,e.formatTime)(Date.now())).getTime(),s=(0,e.dateCustomFormat)((0,e.formatTime)(n)),r=(0,e.dateCustomFormat)((0,e.formatTime)(n+864e5)),h=t.getStorageSync("hotelCheckTime")||{};if(h.checkInTime?(a=(0,e.dateCustomFormat)((0,e.formatTime)(h.checkInTime))||s,c=new Date(a.customDay).getTime()):(a=s,c=n),h.checkOutTime){var m=(0,e.dateCustomFormat)((0,e.formatTime)(h.checkOutTime))||{};m.customDay&&m.customDay>a.customDay?(i=m,o=h.checkOutTime):(i=r,o=n+864e5)}else i=r,o=n+864e5;this.setData({checkInTime:a,checkOutTime:i,stayNights:this.calculateDiffDays(c,o)})},calculateDiffDays:function(t,a){t=new Date((0,e.formatTime)(t)).getTime();var i=(a=new Date((0,e.formatTime)(a)).getTime())-t;return i>0?i/864e5:0},reloadDate:function(){var a=t.getStorageSync("hotelCheckTime")||{},i=a.checkInTime?(0,e.dateCustomFormat)((0,e.formatTime)(a.checkInTime)):this.data.checkInTime,c=a.checkOutTime?(0,e.dateCustomFormat)((0,e.formatTime)(a.checkOutTime)):this.data.checkOutTime;this.setData({checkInTime:i,checkOutTime:c,stayNights:this.calculateDiffDays(a.checkInTime,a.checkOutTime)||this.data.stayNights})}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-sug-hotel/hotel.js'});require("search/components/component-sug-hotel/hotel.js");$gwx80_XC_11=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_11 || [];
function gz$gwx80_XC_11_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'sugWordList'])
Z([3,'sug-result-list-wrapper'])
Z([3,'true'])
Z([a,[3,'max-height: '],[[2,'+'],[[7],[3,'scrollViewHeight']],[1,'rpx']],[3,';']])
Z([[7],[3,'sugWordList']])
Z([3,'index'])
Z([a,[3,'tag'],[[7],[3,'index']]])
Z([[2,'&&'],[[2,'==='],[[6],[[7],[3,'item']],[3,'sug_template']],[1,'aladdin']],[[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'aladdinHotel']]])
Z([3,'onDynamicItemTap'])
Z(z[6][2])
Z([[7],[3,'inputValue']])
Z([[7],[3,'item']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'sug_template']],[1,'channel_ticket_transportation']])
Z([3,'suggest-item'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'channel_ticket_air']])
Z(z[8])
Z(z[6][2])
Z(z[10])
Z(z[11])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'channel_ticket_bus']])
Z(z[8])
Z(z[6][2])
Z(z[10])
Z(z[11])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'channel_ticket_train']])
Z(z[8])
Z(z[6][2])
Z(z[10])
Z(z[11])
Z([3,'onSugItemTap'])
Z(z[13])
Z(z[6][2])
Z(z[11])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'direct']])
Z([3,'top-row'])
Z([3,'top-row-left'])
Z([3,'sug-search-icon'])
Z([3,'30'])
Z([[6],[[7],[3,'item']],[3,'iconUrl']])
Z(z[37])
Z([1,34])
Z([3,'byte'])
Z([[6],[[7],[3,'item']],[3,'sug_keyword']])
Z([[6],[[7],[3,'item']],[3,'sug_display']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'_type']],[1,'poi']])
Z(z[35])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[37])
Z(z[40])
Z(z[41])
Z(z[42])
Z([3,'bottom-row'])
Z([1,40])
Z(z[41])
Z([[6],[[7],[3,'item']],[3,'subTitle']])
Z(z[43])
Z([3,'top-row-left fill'])
Z(z[36])
Z(z[37])
Z(z[38])
Z(z[37])
Z(z[40])
Z(z[41])
Z(z[42])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_11_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_11=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_11=true;
var x=['./search/components/component-sug-list/sug-list.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_11_1()
var lCI=_v()
_(r,lCI)
if(_oz(z,0,e,s,gg)){lCI.wxVkey=1
var aDI=_mz(z,'scroll-view',['class',1,'scrollY',1,'style',2],[],e,s,gg)
var tEI=_v()
_(aDI,tEI)
var eFI=function(oHI,bGI,xII,gg){
var fKI=_n('view')
_rz(z,fKI,'id',6,oHI,bGI,gg)
var cLI=_v()
_(fKI,cLI)
if(_oz(z,7,oHI,bGI,gg)){cLI.wxVkey=1
var hMI=_mz(z,'hotel',['bind:onDynamicItemTap',8,'index',1,'inputValue',2,'item',3],[],oHI,bGI,gg)
_(cLI,hMI)
}
else if(_oz(z,12,oHI,bGI,gg)){cLI.wxVkey=2
var oNI=_n('view')
_rz(z,oNI,'class',13,oHI,bGI,gg)
var cOI=_v()
_(oNI,cOI)
if(_oz(z,14,oHI,bGI,gg)){cOI.wxVkey=1
var oPI=_mz(z,'plan',['bind:onDynamicItemTap',15,'index',1,'inputValue',2,'item',3],[],oHI,bGI,gg)
_(cOI,oPI)
}
else if(_oz(z,19,oHI,bGI,gg)){cOI.wxVkey=2
var lQI=_mz(z,'bus',['bind:onDynamicItemTap',20,'index',1,'inputValue',2,'item',3],[],oHI,bGI,gg)
_(cOI,lQI)
}
else if(_oz(z,24,oHI,bGI,gg)){cOI.wxVkey=3
var aRI=_mz(z,'train',['bind:onDynamicItemTap',25,'index',1,'inputValue',2,'item',3],[],oHI,bGI,gg)
_(cOI,aRI)
}
cOI.wxXCkey=1
cOI.wxXCkey=3
cOI.wxXCkey=3
cOI.wxXCkey=3
_(cLI,oNI)
}
else{cLI.wxVkey=3
var tSI=_mz(z,'view',['bindtap',29,'class',1,'data-index',2,'data-item',3],[],oHI,bGI,gg)
var eTI=_v()
_(tSI,eTI)
if(_oz(z,33,oHI,bGI,gg)){eTI.wxVkey=1
var bUI=_n('view')
_rz(z,bUI,'class',34,oHI,bGI,gg)
var oVI=_n('view')
_rz(z,oVI,'class',35,oHI,bGI,gg)
var xWI=_mz(z,'component-img',['class',36,'height',1,'src',2,'width',3],[],oHI,bGI,gg)
_(oVI,xWI)
var oXI=_mz(z,'styled-text',['maxLength',40,'mode',1,'text',2],[],oHI,bGI,gg)
_(oVI,oXI)
_(bUI,oVI)
var fYI=_n('styled-text')
_rz(z,fYI,'text',43,oHI,bGI,gg)
_(bUI,fYI)
_(eTI,bUI)
}
else if(_oz(z,44,oHI,bGI,gg)){eTI.wxVkey=2
var cZI=_n('view')
_rz(z,cZI,'class',45,oHI,bGI,gg)
var h1I=_mz(z,'component-img',['class',46,'height',1,'src',2,'width',3],[],oHI,bGI,gg)
_(cZI,h1I)
var o2I=_mz(z,'styled-text',['maxLength',50,'mode',1,'text',2],[],oHI,bGI,gg)
_(cZI,o2I)
_(eTI,cZI)
var c3I=_n('view')
_rz(z,c3I,'class',53,oHI,bGI,gg)
var o4I=_mz(z,'styled-text',['maxLength',54,'mode',1,'text',2],[],oHI,bGI,gg)
_(c3I,o4I)
var l5I=_n('styled-text')
_rz(z,l5I,'text',57,oHI,bGI,gg)
_(c3I,l5I)
_(eTI,c3I)
}
else{eTI.wxVkey=3
var a6I=_n('view')
_rz(z,a6I,'class',58,oHI,bGI,gg)
var t7I=_mz(z,'component-img',['class',59,'height',1,'src',2,'width',3],[],oHI,bGI,gg)
_(a6I,t7I)
var e8I=_mz(z,'styled-text',['maxLength',63,'mode',1,'text',2],[],oHI,bGI,gg)
_(a6I,e8I)
_(eTI,a6I)
}
eTI.wxXCkey=1
eTI.wxXCkey=3
eTI.wxXCkey=3
eTI.wxXCkey=3
_(cLI,tSI)
}
cLI.wxXCkey=1
cLI.wxXCkey=3
cLI.wxXCkey=3
cLI.wxXCkey=3
_(xII,fKI)
return xII
}
tEI.wxXCkey=4
_2z(z,4,eFI,e,s,gg,tEI,'item','index','index')
_(lCI,aDI)
}
lCI.wxXCkey=1
lCI.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_11";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_11();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-sug-list/sug-list.wxml'] = [$gwx80_XC_11, './search/components/component-sug-list/sug-list.wxml'];else __wxAppCode__['search/components/component-sug-list/sug-list.wxml'] = $gwx80_XC_11( './search/components/component-sug-list/sug-list.wxml' );
	;__wxRoute = "search/components/component-sug-list/sug-list";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-sug-list/sug-list.js";define("search/components/component-sug-list/sug-list.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty");require("../../../@babel/runtime/helpers/Arrayincludes");var t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/objectSpread2"),i=require("../../../@babel/runtime/helpers/slicedToArray"),r=require("../../../@babel/runtime/helpers/asyncToGenerator"),n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),s=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var o=s(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),u=require("../../utils/index"),c=require("../../utils/preload.js"),d=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),l=require("../../utils/constant"),p=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js"),h=s(require("../../utils/wx")),g=require("../../utils/login"),f=l.BURIED_POINT_KEY.beforeSearch.cid,m=getApp();(0,d.component)({properties:{placeholder:{type:String},inputValue:{type:String,observer:function(e,t){this.requestSuggest(t)}},options:{type:Object},source:{type:Number},routeType:{type:String,value:"navigateTo"}},data:{sugWordList:[],scrollViewHeight:1200},lifetimes:{created:function(){this.sugItemReportQueue=[],this.pageShowTs=0,this.jumpTs=0},attached:function(){this.setData({scrollViewHeight:this.calculateScrollHeight()||1200})},detached:function(){var e=Date.now();e-this.pageShowTs>500&&e-this.jumpTs>500&&this.reportSugListMV(),this.observers&&this.observers.forEach((function(e){e&&e.disconnect()})),this.canBeViewedObserver&&this.canBeViewedObserver.disconnect()}},pageLifetimes:{show:function(){this.pageShowTs=Date.now()}},methods:{calculateScrollHeight:function(){var e=m.globalData.sysInfo,t=e.screenHeight,a=e.screenWidth,i=m.getMenuRect(m.globalData.sysInfo||n.getSystemInfoSync()).top;return Math.floor(750/a*(t-i)-61)},getWifiInfo:function(){return new Promise((function(e){n.startWifi({success:function(){n.getConnectedWifi({success:function(t){e(t)},fail:function(t){console.log("getwifiinfo-getConnectedWifi fail",t),e({SSID:"",BSSID:"",frequency:"",signalStrength:""})}})},fail:function(t){console.log("getwifiinfo-startWifi fail",t),e({SSID:"",BSSID:"",frequency:"",signalStrength:""})}})}))},requestSuggest:function(e){var n=this;Promise.all([(0,u.getCitiesInfo)(),(0,g.getAuthInfo)(),m.getSysInfo(),this.getWifiInfo()]).then(function(){var s=r(t().mark((function r(s){var o,u,c,d,h,g,f,m,_;return t().wrap((function(t){for(;;)switch(t.prev=t.next){case 0:o=i(s,4),u=o[0],c=o[1],d=o[2],h=o[3],g=u.localCityInfo,f=void 0===g?{}:g,m=u.offsiteCityInfo,_=void 0===m?{}:m,(0,p.request)("https://apimobile.meituan.com/group/v1/deal/search/suggest/".concat(_.id||1),a(a({},l.requestOptions),{},{data:Object.assign({uuid:c.uuid||"",userId:c.userId||-1,token:c.token||"",openId:c.openId||"",input:n.data.inputValue,version_name:"11.14.200",cateId:n.data.options.cateId,locateCityId:_.id||1,client:d.os||"iPad"===d.model?"ipad":"android",position:"".concat(f.lat||-1,",").concat(f.lng||-1),entrance:"1","wifi-name":h&&h.SSID||"","wifi-strength":h&&h.signalStrength||"","wifi-cur":h&&h.frequency||"","wifi-mac":h&&h.BSSID||"",utm_content:c.uuid||"",utm_term:"0",utm_medium:d.os||"iPad"===d.model?"ipad":"android",appType:"wx_xiaochengxu",source:"1",language:(d.language,"zh-Hans")},c.privacyStatus)})).then((function(t){if(t&&t.data&&t.data.data){var a=t.data.data.filter((function(e){return["channel","channel_ticket_transportation","aladdin"].concat(["default"],["waimai","waimai_spu"],["shangou","shangou_spu"],["shopping","normal","cinema","hotel","food","mall","education","travel","entertainment","married","children","domestic","beauty","ktv","overseas","fitness","easylife","flower","car","medicine","OverseaHotel"]).includes(e.sug_template)})),i=[];a.forEach((function(e){e._id64&&(e._id=e._id64),n.isExposableItem(e)&&i.push(e)}));var r=n.data.sugWordList.filter((function(e){return e.observed}));r.forEach((function(t,a){t.inputVal=e,t.itemIndex=a})),n.sugItemReportQueue=n.sugItemReportQueue.concat(r),n.metricsSetData({sugWordList:i},(function(){n.observers=[],i.forEach((function(e,t){n.observers[t]=n.createIntersectionObserver().relativeToViewport(),n.observers[t].observe("#tag".concat(t),(function(t){e.observed=e.observed||t.intersectionRatio>0}))}))}),{key:l.METRICS_KEY.BEFORE_SEARCH.sug_list})}else n.setData({sugWordList:[]})})).catch((function(e){n.setData({sugWordList:[]}),console.error("requestSugList error==>",e)}));case 3:case"end":return t.stop()}}),r)})));return function(e){return s.apply(this,arguments)}}()).catch((function(e){console.error("collectingInfo error==>",e)}))},isExposableItem:function(e){if(["channel","channel_ticket_transportation"].includes(e.sug_template)){var t=e&&e._statTag&&e._statTag.cateid||e&&e.exData&&e.exData.cateid||"";return l.ZHIDA_CATE_ID.includes(t)}return!0},onSugItemTap:function(e){this.handleSugItemJump(e),this.reportSugItemMc(e),this.reportSugListMV()},onDynamicItemTap:function(e){this.reportSugItemMc(e),this.reportSugListMV()},reportSugItemMc:function(t){"tap"!==t.type&&(t=t.detail);var a=t.currentTarget.dataset,i=a.item,r=a.index,n=i.hisIcon,s=i._id,c=i.sug_template,d=i._type,p=i._statTag,h=i.keyword,g=i._channelJump,f=i.iconUrl,m=i._jumpNeed,_=i.isWmPoi,S=i.exData||{},I=S.cateid,y=S.wm_poiid,E=i._jumpNeed||{},T=E.cates,v=void 0===T?"":T,b=E.showType,w=void 0===b?"":b,A=this.data.options.entrance,D={keyword:this.data.inputValue||this.data.placeholder||"",searchkey:h||l.DEFAULT_VALUES.searchkey,entrance:A||1,source:this.data.source||8,cate_id:v&&parseInt(v)||l.DEFAULT_VALUES.cateId,index:r,type:d||"default",id:s||l.DEFAULT_VALUES.id,title:h,abtest:e({},l.AB_CONSTANT.SEARCH_PAGE_SUGGESTED_WORDS_MC,"new"),trace:p||{}},L=l.BURIED_POINT_KEY.beforeSearch.cid,U={};U[L]={bid:l.BURIED_POINT_KEY.beforeSearch.sugListItemMC,keyword:this.data.inputValue||this.data.placeholder||"",searchkey:h||l.DEFAULT_VALUES.searchkey,entrance:A||1,source:this.data.source||8,cate_id:v&&parseInt(v)||l.DEFAULT_VALUES.cateId,index:r,type:d||"default",id:s||l.DEFAULT_VALUES.id,title:h,abtest:e({},l.AB_CONSTANT.SEARCH_PAGE_SUGGESTED_WORDS_MC,"new"),trace:p||{}},o.default.setTagWithCtx((0,u.getPageCtx)(),"group",U),o.default.moduleClick(l.BURIED_POINT_KEY.beforeSearch.sugListItemMC,D,{cid:L}),(0,u.setHistorySearchList)({query:h||this.data.inputValue,icon:n||f,poiid:s,showtype:c||w,cate:v&&parseInt(v)||-1,sug_template:c,type:p.type,_type:d,tag:p,cateid:I,channelJump:g||{},_jumpNeed:m||{},wmid:_?y:""})},handleSugItemJump:function(e){var t=this;"tap"!==e.type&&(e=e.detail);var a=e.currentTarget.dataset.item,i=a._id,r=a.sug_template,n=a._type,s=a.keyword,o=a._channelJump,d=a._iUrl,p=a._jumpNeed,g=(a.exData||{}).wm_poiid,f=a._jumpNeed||{},_=f.cates,S=void 0===_?"":_,I=f.showType,y=void 0===I?"":I,E="/".concat(l.PAGES.result,"?q=").concat(s,"&search_source=").concat(this.data.source,"&page_source=sug"),T={searchType:l.PERF_REPORT_CUSTOM_KEY.NAVIGATE.on_sug_list_item_tap};if("guide"===n){m.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var v=h.default[this.data.routeType],b=o&&o.iUrl||p&&p.iUrl,w=b&&!/^imeituan:/.test(b)?b:E;v&&v({url:w},T)}else"poi"===n?(0,u.getPoiPageUrl)({id:i,showtype:r||y,cate:S&&parseInt(S)||-1,sug_template:r||"",wmid:g||"",iUrl:d||""}).then((function(e){var a=e.url;e.wmNative;m.globalData.SEARCH_INPUTVALUE=t.data.inputValue;var i=h.default[t.data.routeType];i&&i({url:a},T)})).catch((function(e){console.error("getPoiPageUrl error==>",e)})):(this.data.source=2,(0,c.toSearchAndFetchData)({APP:m,routeType:this.data.routeType,path:E,options:this.data.options,keyword:s},T))},reportSugListMV:function(){var e=this.data.sugWordList.filter((function(e){return e.observed}));e.forEach((function(e,t){e.itemIndex=t})),this.sugItemReportQueue=this.sugItemReportQueue.concat(e),this.jumpTs=Date.now(),this.handleLeaveSugList()},handleLeaveSugList:function(){var t=this,a=this.data.options.entrance;(this.sugItemReportQueue||[]).forEach((function(i){var r=i.keyword,n=i._id,s=i._jumpNeed,u=(void 0===s?{cates:""}:s).cates,c=i.sug_template,d=i._type,p=i._statTag,h=i.inputVal,g=i.itemIndex,m={bid:l.BURIED_POINT_KEY.beforeSearch.sugListItemMV,keyword:h||t.data.inputValue||t.data.placeholder||"",searchkey:r||l.DEFAULT_VALUES.searchkey,entrance:a||1,source:t.data.source||8,cate_id:u&&parseInt(u)||l.DEFAULT_VALUES.cateId,index:g,type:d||c||"default",id:n||l.DEFAULT_VALUES.id,title:r,abtest:e({},l.AB_CONSTANT.SEARCH_PAGE_SUGGESTED_WORDS_MV,"new"),trace:p};o.default.moduleViewList(l.BURIED_POINT_KEY.beforeSearch.sugListItemMV,m,{cid:f})})),this.sugItemReportQueue=[]}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-sug-list/sug-list.js'});require("search/components/component-sug-list/sug-list.js");$gwx80_XC_12=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_12 || [];
function gz$gwx80_XC_12_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_12_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_12_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_12_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card-container'])
Z([3,'onTitleTap'])
Z([3,'title-container'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'title-icon-left'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/plan-icon.png'])
Z([3,'title-icon-right'])
Z([3,'https://p0.meituan.net/travelcube/cf4e056ea228a7fe014daeac43f9915e711.png'])
Z([3,'address-line'])
Z([3,'selectAddress'])
Z([3,'start-address'])
Z([3,'start'])
Z([[6],[[7],[3,'startAddress']],[3,'name']])
Z([3,'plus-icon'])
Z([3,'true'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/plus-icon.jpg'])
Z([3,'exhcangeAddress'])
Z([3,'exchange-icon-wrapper'])
Z([[7],[3,'rotateStyle']])
Z([3,'exchange-icon'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/exchange.png'])
Z(z[10])
Z([3,'end-address'])
Z([3,'arrive'])
Z([[6],[[7],[3,'arriveAddress']],[3,'name']])
Z(z[14])
Z(z[15])
Z(z[16])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_12_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_12_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_12=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_12=true;
var x=['./search/components/component-sug-plan/plan.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_12_1()
var o0I=_n('view')
_rz(z,o0I,'class',0,e,s,gg)
var xAJ=_mz(z,'view',['bindtap',1,'class',1,'data-index',2,'data-item',3],[],e,s,gg)
var oBJ=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(xAJ,oBJ)
var fCJ=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(xAJ,fCJ)
_(o0I,xAJ)
var cDJ=_n('view')
_rz(z,cDJ,'class',9,e,s,gg)
var hEJ=_mz(z,'view',['bindtap',10,'class',1,'data-type',2],[],e,s,gg)
var oFJ=_v()
_(hEJ,oFJ)
if(_oz(z,13,e,s,gg)){oFJ.wxVkey=1
}
else{oFJ.wxVkey=2
var cGJ=_mz(z,'image',['class',14,'lazyLoad',1,'src',2],[],e,s,gg)
_(oFJ,cGJ)
}
oFJ.wxXCkey=1
oFJ.wxXCkey=3
_(cDJ,hEJ)
var oHJ=_mz(z,'view',['bindtap',17,'class',1,'style',2],[],e,s,gg)
var lIJ=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(oHJ,lIJ)
_(cDJ,oHJ)
var aJJ=_mz(z,'view',['bindtap',22,'class',1,'data-type',2],[],e,s,gg)
var tKJ=_v()
_(aJJ,tKJ)
if(_oz(z,25,e,s,gg)){tKJ.wxVkey=1
}
else{tKJ.wxVkey=2
var eLJ=_mz(z,'image',['class',26,'lazyLoad',1,'src',2],[],e,s,gg)
_(tKJ,eLJ)
}
tKJ.wxXCkey=1
tKJ.wxXCkey=3
_(cDJ,aJJ)
_(o0I,cDJ)
_(r,o0I)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_12";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_12();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-sug-plan/plan.wxml'] = [$gwx80_XC_12, './search/components/component-sug-plan/plan.wxml'];else __wxAppCode__['search/components/component-sug-plan/plan.wxml'] = $gwx80_XC_12( './search/components/component-sug-plan/plan.wxml' );
	;__wxRoute = "search/components/component-sug-plan/plan";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-sug-plan/plan.js";define("search/components/component-sug-plan/plan.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/slicedToArray"),e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),a=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var r=a(require("../../utils/api")),s=require("../../utils/index"),i=require("../../utils/login"),n=r.default.request,o=getApp();Component({properties:{inputValue:{type:String},item:{type:Object,value:{}},index:{type:Number}},data:{startAddress:{},arriveAddress:{},rotateStyle:"",departDate:{}},lifetimes:{created:function(){var t=getCurrentPages(),e=t[t.length-1];this.angle=0,this.pagePath="/".concat(e.route)},attached:function(){this.initAddress(),this.initDate()}},pageLifetimes:{show:function(){this.reloadAddress(),this.reloadDate(),/search\/pages\/search\/search/.test(this.pagePath||"")&&(o.globalData.SEARCH_INPUTVALUE="")}},methods:{onTitleTap:function(t){o.globalData.SEARCH_INPUTVALUE=this.data.inputValue,e.navigateTo({url:"/traffic-home/pages/index/index?default=2"}),this.triggerEvent("onDynamicItemTap",t)},selectAddress:function(t){var a=t.currentTarget.dataset.type;o.globalData.SEARCH_INPUTVALUE=this.data.inputValue,e.navigateTo({url:"/traffic-home/pages/city/city?channel=flight&type=".concat(a)})},exhcangeAddress:function(){this.angle-=180;var t="transform: rotate(".concat(this.angle,"deg);transition: all 250ms linear;"),a=e.getStorageSync("city.home.flight")||{},r="string"==typeof a?{}:a,s=this.data,i=s.startAddress,n=s.arriveAddress,o=r.start,d=r.arrive;r.arrive=o,r.start=d;try{e.setStorageSync("city.home.flight",r)}catch(t){console.error(t)}this.setData({rotateStyle:t,startAddress:n,arriveAddress:i})},selectDate:function(){o.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var t=this.data,a=t.startAddress,r=t.arriveAddress,s=t.departDate,i="/flight/platform/calendar/calendar?channel=flight&range=365&date=".concat(s.customDay,"&depart=").concat(a.code||"","&arrive=").concat(r.code||"");e.navigateTo({url:i})},searchConfirm:function(t){if(this.checkInput()){o.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var a=this.data,r=a.startAddress,s=a.arriveAddress,i=a.departDate,n="?fromCity=".concat(r.name,"&fromCityCode=").concat(r.code,"&toCity=").concat(s.name,"&toCityCode=").concat(s.code,"&startDate=").concat(i.customDay);e.navigateTo({url:"/flight/pages/list/index"+n}),this.triggerEvent("onDynamicItemTap",t)}},checkInput:function(){var t=this.data,a=t.startAddress,r=t.arriveAddress,s=t.departDate;return a.name?r.name?r.name===a.name?(e.showToast({title:"出发和到达城市不能相同",icon:"none"}),!1):!!s.customDay||(e.showToast({title:"请选择出发日期",icon:"none"}),!1):(e.showToast({title:"请选择目的地",icon:"none"}),!1):(e.showToast({title:"请选择出发地",icon:"none"}),!1)},initAddress:function(){var t=this,a=e.getStorageSync("city.home.flight")||{},r="string"==typeof a?{}:a,s=r.start,i=r.arrive;r.start?this.setData({startAddress:s||this.data.startAddress,arriveAddress:i||this.data.arriveAddress}):this.requestFlightCityCode().then((function(a){if(a){var s=a.cities||[],n={};if(s.length>0){n.name=s[0].name,n.code=s[0].citycode,t.setData({startAddress:n.name?n:t.data.startAddress,arriveAddress:i||t.data.arriveAddress});try{e.setStorageSync("city.home.flight",Object.assign(r,{start:n}))}catch(t){console.error(t)}}}})).catch((function(t){console.error("机票城市码请求失败===>",t)}))},requestFlightCityCode:function(){var e=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(a,r){Promise.all([(0,s.getCitiesInfo)(),(0,i.getAuthInfo)()]).then((function(s){var i=t(s,2),d=i[0],c=i[1],l=d.localCityInfo,u=void 0===l?{}:l,h=Object.assign({trafficsource:"miniprogram%40wap",coachSource:"miniprogram%40wap",formid:"kxmb_wx_".concat(o.globalData.sysInfo.os),userId:c.userId||-1,token:c.token||"",uuid:c.uuid||"",src:"kxmb_wx",platform:o.globalData.sysInfo.os,utm_campaign:"group_wxapp",utm_medium:o.globalData.sysInfo.os,query:u.city||1},e);n({mtsi:!0,useSign:!0,useSignAndSiua:!0,url:"https://api-flight.meituan.com/suggestion/".concat(o.globalData.sysInfo.os,"/4/kxmb_wx/"),data:h,success:function(t){a(t.data.data)},fail:function(t){r(t)}})})).catch((function(t){console.error("requestFlightCityCode error==>",t)}))}))},initDate:function(){var t,a=e.getStorageSync("date.flight")||{};t=a.chosenStart?(0,s.dateCustomFormat)(a.chosenStart.dateStr)||{}:(0,s.dateCustomFormat)(null)||{},this.setData({departDate:t})},reloadAddress:function(){var t=e.getStorageSync("city.home.flight")||{},a="string"==typeof t?{}:t;if(a){var r=a.start,s=a.arrive;this.setData({startAddress:r||this.data.startAddress,arriveAddress:s||this.data.arriveAddress})}},reloadDate:function(){var t=e.getStorageSync("date.flight");t&&t.chosenStart&&this.setData({departDate:(0,s.dateCustomFormat)(t.chosenStart.dateStr)||this.data.departDate})}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-sug-plan/plan.js'});require("search/components/component-sug-plan/plan.js");$gwx80_XC_13=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_13 || [];
function gz$gwx80_XC_13_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_13_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_13_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_13_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'card-container'])
Z([3,'onTitleTap'])
Z([3,'title-container'])
Z([[7],[3,'index']])
Z([[7],[3,'item']])
Z([3,'title-icon-left'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/train-icon.png'])
Z([3,'title-icon-right'])
Z([3,'https://p0.meituan.net/travelcube/cf4e056ea228a7fe014daeac43f9915e711.png'])
Z([3,'address-line'])
Z([3,'selectAddress'])
Z([3,'start-address'])
Z([3,'start'])
Z([[6],[[7],[3,'startAddress']],[3,'name']])
Z([3,'plus-icon'])
Z([3,'true'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/plus-icon.jpg'])
Z([3,'exhcangeAddress'])
Z([3,'exchange-icon-wrapper'])
Z([[7],[3,'rotateStyle']])
Z([3,'exchange-icon'])
Z([3,'https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/exchange.png'])
Z(z[10])
Z([3,'end-address'])
Z([3,'arrive'])
Z([[6],[[7],[3,'arriveAddress']],[3,'name']])
Z(z[14])
Z(z[15])
Z(z[16])
Z([3,''])
Z([3,'filter-container'])
Z([3,'selectAdditionalOptions'])
Z([3,'high-speed-train-container'])
Z([3,'highSpeed'])
Z([3,'select-icon'])
Z([[2,'?:'],[[7],[3,'onlyHighSpeedTrain']],[[7],[3,'selectedIconUrl']],[[7],[3,'unselectedIconUrl']]])
Z(z[31])
Z([3,'student-ticket-container'])
Z([3,'student'])
Z(z[34])
Z([[2,'?:'],[[7],[3,'studentTicket']],[[7],[3,'selectedIconUrl']],[[7],[3,'unselectedIconUrl']]])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_13_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_13_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_13=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_13=true;
var x=['./search/components/component-sug-train/train.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_13_1()
var oNJ=_n('view')
_rz(z,oNJ,'class',0,e,s,gg)
var xOJ=_mz(z,'view',['bindtap',1,'class',1,'data-index',2,'data-item',3],[],e,s,gg)
var oPJ=_mz(z,'image',['class',5,'src',1],[],e,s,gg)
_(xOJ,oPJ)
var fQJ=_mz(z,'image',['class',7,'src',1],[],e,s,gg)
_(xOJ,fQJ)
_(oNJ,xOJ)
var cRJ=_n('view')
_rz(z,cRJ,'class',9,e,s,gg)
var hSJ=_mz(z,'view',['bindtap',10,'class',1,'data-type',2],[],e,s,gg)
var oTJ=_v()
_(hSJ,oTJ)
if(_oz(z,13,e,s,gg)){oTJ.wxVkey=1
}
else{oTJ.wxVkey=2
var cUJ=_mz(z,'image',['class',14,'lazyLoad',1,'src',2],[],e,s,gg)
_(oTJ,cUJ)
}
oTJ.wxXCkey=1
oTJ.wxXCkey=3
_(cRJ,hSJ)
var oVJ=_mz(z,'view',['bindtap',17,'class',1,'style',2],[],e,s,gg)
var lWJ=_mz(z,'image',['class',20,'src',1],[],e,s,gg)
_(oVJ,lWJ)
_(cRJ,oVJ)
var aXJ=_mz(z,'view',['bindtap',22,'class',1,'data-type',2],[],e,s,gg)
var tYJ=_v()
_(aXJ,tYJ)
if(_oz(z,25,e,s,gg)){tYJ.wxVkey=1
}
else{tYJ.wxVkey=2
var eZJ=_mz(z,'image',['class',26,'lazyLoad',1,'src',2],[],e,s,gg)
_(tYJ,eZJ)
}
tYJ.wxXCkey=1
tYJ.wxXCkey=3
_(cRJ,aXJ)
_(oNJ,cRJ)
var b1J=_mz(z,'view',['bindtap',29,'class',1],[],e,s,gg)
var o2J=_mz(z,'view',['bindtap',31,'class',1,'data-type',2],[],e,s,gg)
var x3J=_mz(z,'image',['class',34,'src',1],[],e,s,gg)
_(o2J,x3J)
_(b1J,o2J)
var o4J=_mz(z,'view',['bindtap',36,'class',1,'data-type',2],[],e,s,gg)
var f5J=_mz(z,'image',['class',39,'src',1],[],e,s,gg)
_(o4J,f5J)
_(b1J,o4J)
_(oNJ,b1J)
_(r,oNJ)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_13";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_13();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-sug-train/train.wxml'] = [$gwx80_XC_13, './search/components/component-sug-train/train.wxml'];else __wxAppCode__['search/components/component-sug-train/train.wxml'] = $gwx80_XC_13( './search/components/component-sug-train/train.wxml' );
	;__wxRoute = "search/components/component-sug-train/train";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-sug-train/train.js";define("search/components/component-sug-train/train.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/slicedToArray"),a=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),e=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var r=e(require("../../utils/api")),s=require("../../utils/index"),i=require("../../utils/login"),n=r.default.request,o=getApp();Component({properties:{inputValue:{type:String},item:{type:Object,value:{}},index:{type:Number}},data:{startAddress:{},arriveAddress:{},rotateStyle:"",departDate:{},studentTicket:!1,onlyHighSpeedTrain:!1,unselectedIconUrl:"https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/unselected-icon.png",selectedIconUrl:"https://s3plus.meituan.net/v1/mss_f133e1ebcdf643f5b1ea1aa50ca03491/mt-wxapp-search/assets/images/selected-icon.png"},lifetimes:{created:function(){var t=getCurrentPages(),a=t[t.length-1];this.angle=0,this.pagePath="/".concat(a.route),this.initSwitchesStorage()},attached:function(){this.initAddress(),this.initDate()}},pageLifetimes:{show:function(){this.reloadAddress(),this.reloadDate(),/search\/pages\/search\/search/.test(this.pagePath||"")&&(o.globalData.SEARCH_INPUTVALUE="")}},methods:{onTitleTap:function(t){o.globalData.SEARCH_INPUTVALUE=this.data.inputValue,a.navigateTo({url:"/traffic-home/pages/index/index?default=1"}),this.triggerEvent("onDynamicItemTap",t)},selectAddress:function(t){var e=t.currentTarget.dataset.type;o.globalData.SEARCH_INPUTVALUE=this.data.inputValue,a.navigateTo({url:"/traffic-home/pages/city/city?channel=train&type=".concat(e)})},exhcangeAddress:function(){this.angle-=180;var t="transform: rotate(".concat(this.angle,"deg);transition: all 250ms linear;"),e=a.getStorageSync("city.home.train")||{};"string"==typeof e&&(e=JSON.parse(e));var r=this.data,s=r.startAddress,i=r.arriveAddress,n=e,o=n.start,c=n.arrive;e.arrive=o||s,e.start=c||i;try{a.setStorageSync("city.home.train",e)}catch(t){console.error(t)}this.setData({rotateStyle:t,startAddress:i,arriveAddress:s})},selectDate:function(){o.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var t=this.data.departDate,e="/train/pages/calendar/calendar?channel=train&range=15&date=".concat(t.customDay);a.navigateTo({url:e})},selectAdditionalOptions:function(t){var e=t.currentTarget.dataset.type;"student"===e?a.showModal({content:"抱歉，美团小程序暂不支持购买学生票。如需购票请前往车站窗口办理，或尝试联系美团客服协助。",showCancel:!1,confirmText:"我知道了"}):"highSpeed"===e&&this.setData({onlyHighSpeedTrain:!this.data.onlyHighSpeedTrain})},searchConfirm:function(t){if(this.checkInput()){o.globalData.SEARCH_INPUTVALUE=this.data.inputValue;var e=this.data,r=e.startAddress,s=e.arriveAddress,i=e.departDate,n=e.onlyHighSpeedTrain,c="?from_station_name=".concat(r.name,"&from_station_telecode=").concat(r.code,"&to_station_name=").concat(s.name,"&to_station_telecode=").concat(s.code,"&start_date=").concat(i.customDay,"&trainType=").concat(n?1:0);a.navigateTo({url:"/train/pages/list/index"+c}),this.triggerEvent("onDynamicItemTap",t)}},checkInput:function(){var t=this.data,e=t.startAddress,r=t.arriveAddress,s=t.departDate;return e.name?r.name?r.name===e.name?(a.showToast({title:"出发和到达城市不能相同",icon:"none"}),!1):!!s.customDay||(a.showToast({title:"请选择出发日期",icon:"none"}),!1):(a.showToast({title:"请选择目的地",icon:"none"}),!1):(a.showToast({title:"请选择出发地",icon:"none"}),!1)},initAddress:function(){var t=this,e=a.getStorageSync("city.home.train")||{};"string"==typeof e&&(e=JSON.parse(e));var r=e,s=r.start,i=r.arrive;e.start?this.setData({startAddress:s||this.data.startAddress,arriveAddress:i||this.data.arriveAddress}):this.requestRecommendTrainStations().then((function(r){if(r){var s=r||{},i=s.fromStation,n=s.toStation,o={},c={};i&&(o.name=i.stationName,o.code=i.stationCode),n&&(c.name=n.stationName,c.code=n.stationCode),t.setData({startAddress:o.name?o:t.data.startAddress,arriveAddress:c.name?c:t.data.arriveAddress});try{a.setStorageSync("city.home.train",Object.assign(e,{start:o,arrive:c}))}catch(t){console.error(t)}}})).catch((function(t){console.error("火车城市码请求失败===>",t)}))},requestRecommendTrainStations:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(e,r){Promise.all([(0,s.getCitiesInfo)(),(0,i.getAuthInfo)()]).then((function(s){var i=t(s,2),c=i[0],d=i[1],u=c.localCityInfo,l=void 0===u?{}:u,m=c.offsiteCityInfo,h=void 0===m?{}:m,g=Object.assign({trafficsource:"miniprogram%40wap",coachSource:"miniprogram%40wap",train_source:"miniprogram%40wap",formid:"kxmb_wx_".concat(o.globalData.sysInfo.os),userId:d.userId||-1,token:d.token||"",uuid:d.uuid||"",src:"kxmb_wx",platform:o.globalData.sysInfo.os,utm_campaign:"group_wxapp",utm_medium:o.globalData.sysInfo.os,homepageCityId:h.id||1,locationCityId:l.id||1},a);n({mtsi:!0,useSign:!0,useSignAndSiua:!0,url:"https://apitrain.meituan.com/native/relatedInfo/getRecommendFTD",data:g,success:function(t){e(t.data.data)},fail:function(t){r(t)}}).catch((function(t){console.error("requestRecommendTrainStations error==>",t)}))}))}))},requestSwitches:function(){var a=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};return new Promise((function(e,r){Promise.all([(0,s.getCitiesInfo)(),(0,i.getAuthInfo)()]).then((function(s){var i=t(s,2),c=(i[0],i[1]),d=Object.assign({trafficsource:"miniprogram%40wap",coachSource:"miniprogram%40wap",train_source:"miniprogram%40wap",formid:"kxmb_wx_".concat(o.globalData.sysInfo.os),userId:c.userId||-1,token:c.token||"",uuid:c.uuid||"",src:"kxmb_wx",platform:o.globalData.sysInfo.os,utm_campaign:"group_wxapp",utm_medium:o.globalData.sysInfo.os},a);n({mtsi:!0,useSign:!0,useSignAndSiua:!0,url:"https://apitrain.meituan.com/switches",data:d,success:function(t){e(t.data&&t.data.data||{})},fail:function(t){r(t)}})}))}))},initSwitchesStorage:function(){var t={calendar:{calendarDay:59,yuShouDay:0},qiangpiao:{qiangpiaoStatus:!0},yupiaoThreshold:0,book12306EndTime:"23:00",book12306StartTime:"05:00"};this.requestSwitches().then((function(e){var r=(new Date).getTime(),s=Object.assign({},t,e);try{a.setStorageSync("/train/get-switches-time",r),a.setStorageSync("/train/switches",s)}catch(t){console.error(t)}})).catch((function(t){console.error("Fetch switches data failed===>",t)}))},initDate:function(){var t,e=a.getStorageSync("date.train")||{};t=e.chosenStart?(0,s.dateCustomFormat)(e.chosenStart.dateStr)||{}:(0,s.dateCustomFormat)(null)||{},this.setData({departDate:t})},reloadAddress:function(){var t=a.getStorageSync("city.home.train")||{},e="string"==typeof t?{}:t;if(e){var r=e.start,s=e.arrive;this.setData({startAddress:r||this.data.startAddress,arriveAddress:s||this.data.arriveAddress})}},reloadDate:function(){var t=a.getStorageSync("date.train");t&&t.chosenStart&&this.setData({departDate:(0,s.dateCustomFormat)(t.chosenStart.dateStr)||this.data.departDate})}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-sug-train/train.js'});require("search/components/component-sug-train/train.js");$gwx80_XC_14=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_14 || [];
function gz$gwx80_XC_14_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_14_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_14_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_14_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'tabs-container'])
Z([a,[3,'item'],[[2,'?:'],[[2,'<'],[[7],[3,'currentIndex']],[1,2]],[1,0],[[2,'-'],[[7],[3,'currentIndex']],[1,1]]]])
Z([3,'true'])
Z([[7],[3,'data']])
Z([3,'index'])
Z([3,'onChangeTab'])
Z([a,[3,'tab '],[[2,'?:'],[[2,'==='],[[7],[3,'currentIndex']],[[6],[[7],[3,'item']],[3,'index']]],[1,'active'],[1,'']]])
Z([[6],[[7],[3,'item']],[3,'id']])
Z([[6],[[7],[3,'item']],[3,'index']])
Z([[6],[[7],[3,'item']],[3,'name']])
Z([a,z[1][1],[[7],[3,'index']]])
Z([[2,'==='],[[7],[3,'currentIndex']],[[6],[[7],[3,'item']],[3,'index']]])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_14_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_14_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_14=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_14=true;
var x=['./search/components/component-tabs/tabs.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_14_1()
var h7J=_n('view')
var o8J=_mz(z,'scroll-view',['scrollX',-1,'class',0,'scrollIntoView',1,'scrollWithAnimation',1],[],e,s,gg)
var c9J=_v()
_(o8J,c9J)
var o0J=function(aBK,lAK,tCK,gg){
var bEK=_mz(z,'view',['bindtap',5,'class',1,'data-id',2,'data-index',3,'data-name',4,'id',5],[],aBK,lAK,gg)
var oFK=_v()
_(bEK,oFK)
if(_oz(z,11,aBK,lAK,gg)){oFK.wxVkey=1
}
oFK.wxXCkey=1
_(tCK,bEK)
return tCK
}
c9J.wxXCkey=2
_2z(z,3,o0J,e,s,gg,c9J,'item','index','index')
_(h7J,o8J)
var xGK=_n('slot')
_(h7J,xGK)
_(r,h7J)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_14";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_14();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-tabs/tabs.wxml'] = [$gwx80_XC_14, './search/components/component-tabs/tabs.wxml'];else __wxAppCode__['search/components/component-tabs/tabs.wxml'] = $gwx80_XC_14( './search/components/component-tabs/tabs.wxml' );
	;__wxRoute = "search/components/component-tabs/tabs";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-tabs/tabs.js";define("search/components/component-tabs/tabs.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({properties:{data:{type:Array,value:[],observer:"onDataChange"},currentIndex:{type:Number,value:0}},data:{},attached:function(){},methods:{onDataChange:function(){},onChangeTab:function(e){var t=e.currentTarget&&e.currentTarget.dataset||{},n=t.index,a=t.id,r=t.name;this.properties.currentIndex!==n&&(this.setData({currentIndex:n}),this.triggerEvent("onChangeTab",{index:n,id:a,name:r}))}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-tabs/tabs.js'});require("search/components/component-tabs/tabs.js");$gwx80_XC_15=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_15 || [];
function gz$gwx80_XC_15_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_15_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_15_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_15_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[2,'&&'],[[2,'&&'],[[6],[[7],[3,'tag']],[3,'text']],[[2,'!'],[[6],[[7],[3,'tag']],[3,'leftIcon']]]],[[2,'!'],[[6],[[7],[3,'tag']],[3,'rightIcon']]]])
Z([3,'max-height'])
Z([1,1])
Z([[6],[[7],[3,'tag']],[3,'text']])
Z([[6],[[7],[3,'tag']],[3,'image']])
Z([3,'tag-v6 tag-v6-image'])
Z([[6],[[6],[[7],[3,'tag']],[3,'image']],[3,'url']])
Z([a,[3,'background-color: '],[[6],[[7],[3,'tag']],[3,'backgroundColor']],[3,'; height: '],[[2,'||'],[[2,'*'],[[6],[[6],[[7],[3,'tag']],[3,'image']],[3,'height']],[1,2]],[1,32]],[3,'rpx; width: '],[[2,'*'],[[6],[[6],[[7],[3,'tag']],[3,'image']],[3,'width']],[1,2]],[3,'rpx;'],[[7],[3,'lineHeightStyle']]])
Z([[2,'&&'],[[6],[[7],[3,'tag']],[3,'text']],[[6],[[7],[3,'tag']],[3,'leftIcon']]])
Z([3,'icon-tag-v6'])
Z([[6],[[6],[[7],[3,'tag']],[3,'leftIcon']],[3,'url']])
Z(z[10])
Z([a,[3,'height:'],[[2,'||'],[[2,'*'],[[6],[[6],[[7],[3,'tag']],[3,'leftIcon']],[3,'height']],[1,2]],[1,32]],[3,'rpx;width:'],[[2,'*'],[[6],[[6],[[7],[3,'tag']],[3,'leftIcon']],[3,'width']],[1,2]],[3,'rpx;flex-shrink:0;']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[2,'&&'],[[2,'&&'],[[2,'!'],[[6],[[7],[3,'tag']],[3,'leftIcon']]],[[6],[[7],[3,'tag']],[3,'text']]],[[6],[[7],[3,'tag']],[3,'rightIcon']]])
Z([3,'tag-v6'])
Z([a,[[12],[[6],[[7],[3,'wxsContext']],[3,'formatTag']],[[5],[[7],[3,'tag']]]],[3,';'],z[7][8]])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[6],[[6],[[7],[3,'tag']],[3,'rightIcon']],[3,'url']])
Z(z[22])
Z([3,'height: 20rpx; width: 20rpx; margin-left: 6rpx; flex-shrink: 0'])
Z([[2,'>'],[[6],[[6],[[7],[3,'tag']],[3,'subTags']],[3,'length']],[1,0]])
Z([[6],[[7],[3,'tag']],[3,'subTags']])
Z([3,'index'])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,1]])
Z([3,'multiple-tag-icon'])
Z([[6],[[7],[3,'item']],[3,'url']])
Z([a,z[12][1],[[2,'*'],[[6],[[7],[3,'item']],[3,'height']],[1,2]],z[12][3],[[2,'*'],[[6],[[7],[3,'item']],[3,'width']],[1,2]],z[7][7]])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,0]])
Z([3,'sub-tag-v6 max-height'])
Z(z[2])
Z([[12],[[6],[[7],[3,'wxsContext']],[3,'formatTag']],[[5],[[7],[3,'item']]]])
Z([[6],[[7],[3,'item']],[3,'text']])
Z([[2,'==='],[[6],[[7],[3,'item']],[3,'type']],[1,2]])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_15_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_15_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_15=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_15=true;
var x=['./search/components/component-tag-v6/tag-v6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_15_1()
var fIK=_v()
_(r,fIK)
if(_oz(z,0,e,s,gg)){fIK.wxVkey=1
var oNK=_mz(z,'styled-text',['class',1,'lines',1,'text',2],[],e,s,gg)
_(fIK,oNK)
}
var cJK=_v()
_(r,cJK)
if(_oz(z,4,e,s,gg)){cJK.wxVkey=1
var lOK=_mz(z,'image',['class',5,'src',1,'style',2],[],e,s,gg)
_(cJK,lOK)
}
var hKK=_v()
_(r,hKK)
if(_oz(z,8,e,s,gg)){hKK.wxVkey=1
var aPK=_n('view')
_rz(z,aPK,'class',9,e,s,gg)
var tQK=_v()
_(aPK,tQK)
if(_oz(z,10,e,s,gg)){tQK.wxVkey=1
var eRK=_mz(z,'image',['src',11,'style',1],[],e,s,gg)
_(tQK,eRK)
}
var bSK=_mz(z,'styled-text',['class',13,'lines',1,'text',2],[],e,s,gg)
_(aPK,bSK)
tQK.wxXCkey=1
tQK.wxXCkey=3
_(hKK,aPK)
}
var oLK=_v()
_(r,oLK)
if(_oz(z,16,e,s,gg)){oLK.wxVkey=1
var oTK=_mz(z,'view',['class',17,'style',1],[],e,s,gg)
var oVK=_mz(z,'styled-text',['class',19,'lines',1,'text',2],[],e,s,gg)
_(oTK,oVK)
var xUK=_v()
_(oTK,xUK)
if(_oz(z,22,e,s,gg)){xUK.wxVkey=1
var fWK=_mz(z,'image',['src',23,'style',1],[],e,s,gg)
_(xUK,fWK)
}
xUK.wxXCkey=1
xUK.wxXCkey=3
_(oLK,oTK)
}
var cMK=_v()
_(r,cMK)
if(_oz(z,25,e,s,gg)){cMK.wxVkey=1
var cXK=_v()
_(cMK,cXK)
var hYK=function(c1K,oZK,o2K,gg){
var a4K=_v()
_(o2K,a4K)
if(_oz(z,28,c1K,oZK,gg)){a4K.wxVkey=1
var b7K=_mz(z,'image',['class',29,'src',1,'style',2],[],c1K,oZK,gg)
_(a4K,b7K)
}
var t5K=_v()
_(o2K,t5K)
if(_oz(z,32,c1K,oZK,gg)){t5K.wxVkey=1
var o8K=_mz(z,'styled-text',['class',33,'lines',1,'style',2,'text',3],[],c1K,oZK,gg)
_(t5K,o8K)
}
var e6K=_v()
_(o2K,e6K)
if(_oz(z,37,c1K,oZK,gg)){e6K.wxVkey=1
}
a4K.wxXCkey=1
a4K.wxXCkey=3
t5K.wxXCkey=1
t5K.wxXCkey=3
e6K.wxXCkey=1
return o2K
}
cXK.wxXCkey=4
_2z(z,26,hYK,e,s,gg,cXK,'item','index','index')
}
fIK.wxXCkey=1
fIK.wxXCkey=3
cJK.wxXCkey=1
cJK.wxXCkey=3
hKK.wxXCkey=1
hKK.wxXCkey=3
oLK.wxXCkey=1
oLK.wxXCkey=3
cMK.wxXCkey=1
cMK.wxXCkey=3
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_15";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_15();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-tag-v6/tag-v6.wxml'] = [$gwx80_XC_15, './search/components/component-tag-v6/tag-v6.wxml'];else __wxAppCode__['search/components/component-tag-v6/tag-v6.wxml'] = $gwx80_XC_15( './search/components/component-tag-v6/tag-v6.wxml' );
	;__wxRoute = "search/components/component-tag-v6/tag-v6";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-tag-v6/tag-v6.js";define("search/components/component-tag-v6/tag-v6.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=getApp();Component({options:{styleIsolation:"apply-shared",virtualHost:!0},properties:{tag:{type:Object,value:{}}},data:{lineHeightStyle:""},lifetimes:{attached:function(){"android"===((t.globalData||{}).sysInfo||{}).platform&&this.setData({lineHeightStyle:"line-height: 20rpx;"})}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-tag-v6/tag-v6.js'});require("search/components/component-tag-v6/tag-v6.js");$gwx80_XC_16=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_16 || [];
function gz$gwx80_XC_16_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([a,[3,'padding-left: 30rpx; line-height:'],[[2,'||'],[[6],[[6],[[7],[3,'data']],[3,'itemDynamic']],[3,'templateHeight']],[1,69]],[3,'rpx; background-color: #FFF9DE']])
Z([[2,'&&'],[[6],[[6],[[7],[3,'data']],[3,'itemDynamic']],[3,'title']],[[6],[[6],[[6],[[7],[3,'data']],[3,'itemDynamic']],[3,'title']],[3,'text1']]])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_16_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_16=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_16=true;
var x=['./search/components/component-tips-apply/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_16_1()
var o0K=_mz(z,'component-tips',['style',0,'text',1],[],e,s,gg)
_(r,o0K)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_16";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_16();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-tips-apply/index.wxml'] = [$gwx80_XC_16, './search/components/component-tips-apply/index.wxml'];else __wxAppCode__['search/components/component-tips-apply/index.wxml'] = $gwx80_XC_16( './search/components/component-tips-apply/index.wxml' );
	;__wxRoute = "search/components/component-tips-apply/index";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-tips-apply/index.js";define("search/components/component-tips-apply/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/defineProperty"),e=require("../../../@babel/runtime/helpers/objectSpread2"),a=function(t){return t&&t.__esModule?t:{default:t}};Object.defineProperty(exports,"__esModule",{value:!0});var r=a(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),o=a(require("../../utils/index")),i="b_group_oldtips_wxapp_mv",n=getApp();Component({options:{virtualHost:!0,styleIsolation:"apply-shared"},properties:{data:{type:Object,value:{},observer:"onDataSourceChange"},searchBarData:{type:Object,value:{}},options:{type:Object,value:{}}},data:{},methods:{getReportData:function(){var a=o.default.getCommonReportData.call(this),r=this.data.data.itemDynamic,s=r.title,p=r.trace;return e({title:s,trace:p,city:n.globalData.cityId,abtest:t({},i,"new")},a)},reportCommonMv:function(){var t=this.getReportData();r.default.moduleView(i,t,{cid:"c_v08khz16"}),this.extraData&&(this.extraData.reportCommonMvDone=!0)},onDataSourceChange:function(t){Object.keys(t).length>0&&this.extraData&&!this.extraData.reportCommonMvDone&&this.reportCommonMv()}},lifetimes:{created:function(){this.extraData={},this.extraData.reportCommonMvDone=!1},attached:function(){},detached:function(){}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-tips-apply/index.js'});require("search/components/component-tips-apply/index.js");$gwx80_XC_17=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_17 || [];
function gz$gwx80_XC_17_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_17_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_17_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_17_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'text']])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_17_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_17_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_17=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_17=true;
var x=['./search/components/component-tips/index.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_17_1()
var cBL=_n('styled-text')
_rz(z,cBL,'text',0,e,s,gg)
_(r,cBL)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_17";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_17();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-tips/index.wxml'] = [$gwx80_XC_17, './search/components/component-tips/index.wxml'];else __wxAppCode__['search/components/component-tips/index.wxml'] = $gwx80_XC_17( './search/components/component-tips/index.wxml' );
	;__wxRoute = "search/components/component-tips/index";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-tips/index.js";define("search/components/component-tips/index.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";Component({options:{virtualHost:!0,styleIsolation:"apply-shared"},properties:{text:{type:String,value:""},style:{type:String,value:""}},data:{},methods:{},lifetimes:{created:function(){},attached:function(){},detached:function(){}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-tips/index.js'});require("search/components/component-tips/index.js");$gwx80_XC_18=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_18 || [];
function gz$gwx80_XC_18_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_18_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_18_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_18_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([[7],[3,'notPoiList']])
Z([3,'id'])
Z([[9],[[9],[[9],[[9],[[10],[[7],[3,'item']]],[[8],'gatherItemId',[[6],[[7],[3,'item']],[3,'getherId']]]],[[8],'gatherIndex',[[6],[[7],[3,'item']],[3,'gatherIndex']]]],[[8],'templateIndex',[[6],[[7],[3,'item']],[3,'templateIndex']]]],[[8],'templateItem',[[7],[3,'item']]]])
Z([[6],[[7],[3,'item']],[3,'templateName']])
Z([3,'waterfall-container'])
Z([[7],[3,'leftList']])
Z(z[1])
Z(z[2])
Z(z[3])
Z([[7],[3,'rightList']])
Z(z[1])
Z(z[2])
Z(z[3])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_18_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_18_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_18=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_18=true;
var x=['./search/components/component-waterfall/waterfall.wxml','../../tpls/search-result/search-result-v6.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_18_1()
var oDL=e_[x[0]].i
_ai(oDL,x[1],e_,x[0],1,1)
var cEL=_n('view')
var oFL=_v()
_(cEL,oFL)
var lGL=function(tIL,aHL,eJL,gg){
var oLL=_v()
_(eJL,oLL)
var xML=_oz(z,3,tIL,aHL,gg)
var oNL=_gd(x[0],xML,e_,d_)
if(oNL){
var fOL=_1z(z,2,tIL,aHL,gg) || {}
var cur_globalf=gg.f
oLL.wxXCkey=3
oNL(fOL,fOL,oLL,gg)
gg.f=cur_globalf
}
else _w(xML,x[0],1,124)
return eJL
}
oFL.wxXCkey=2
_2z(z,0,lGL,e,s,gg,oFL,'item','index','id')
var cPL=_n('view')
_rz(z,cPL,'class',4,e,s,gg)
var hQL=_v()
_(cPL,hQL)
var oRL=function(oTL,cSL,lUL,gg){
var tWL=_v()
_(lUL,tWL)
var eXL=_oz(z,8,oTL,cSL,gg)
var bYL=_gd(x[0],eXL,e_,d_)
if(bYL){
var oZL=_1z(z,7,oTL,cSL,gg) || {}
var cur_globalf=gg.f
tWL.wxXCkey=3
bYL(oZL,oZL,tWL,gg)
gg.f=cur_globalf
}
else _w(eXL,x[0],1,403)
return lUL
}
hQL.wxXCkey=2
_2z(z,5,oRL,e,s,gg,hQL,'item','index','id')
var x1L=_v()
_(cPL,x1L)
var o2L=function(c4L,f3L,h5L,gg){
var c7L=_v()
_(h5L,c7L)
var o8L=_oz(z,12,c4L,f3L,gg)
var l9L=_gd(x[0],o8L,e_,d_)
if(l9L){
var a0L=_1z(z,11,c4L,f3L,gg) || {}
var cur_globalf=gg.f
c7L.wxXCkey=3
l9L(a0L,a0L,c7L,gg)
gg.f=cur_globalf
}
else _w(o8L,x[0],1,657)
return h5L
}
x1L.wxXCkey=2
_2z(z,9,o2L,e,s,gg,x1L,'item','index','id')
_(cEL,cPL)
_(r,cEL)
oDL.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_18";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_18();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/components/component-waterfall/waterfall.wxml'] = [$gwx80_XC_18, './search/components/component-waterfall/waterfall.wxml'];else __wxAppCode__['search/components/component-waterfall/waterfall.wxml'] = $gwx80_XC_18( './search/components/component-waterfall/waterfall.wxml' );
	;__wxRoute = "search/components/component-waterfall/waterfall";__wxRouteBegin = true;__wxAppCurrentFile__="search/components/component-waterfall/waterfall.js";define("search/components/component-waterfall/waterfall.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var t=require("../../../@babel/runtime/helpers/objectSpread2");Object.defineProperty(exports,"__esModule",{value:!0});var e=require("../../utils/index");Component({properties:{data:{type:Object,default:{},observer:"onDataChange"}},data:{leftList:[],rightList:[],notPoiList:[]},lifetimes:{created:function(){this.extraData={}}},methods:{onDataChange:function(t){var e=this.getSplitData(t),i=e.leftPoiList,a=void 0===i?[]:i,n=e.rightPoiList,s=void 0===n?[]:n,o=e.notPoiList,r=void 0===o?[]:o;a.length>0||s.length>0||r.length>0?this.setSplitData(a,s,r):this.setData({leftList:[],rightList:[],notPoiList:[]})},getSplitData:function(t){var e=[],i=[],a=[],n=[];return t&&0===t.length||!t?{}:(t.forEach((function(t,a){t&&"baoyou"===t.id&&(t&&t.items||[]).forEach((function(n,s){n.gatherIndex=a,n.templateIndex=s,n.getherId=t&&t.id,"miniprogram_double_spu"===n.templateName?e.push(n):i.push(n)}))})),e.forEach((function(t,e){e%2?n.push(t):a.push(t)})),{leftPoiList:a,rightPoiList:n,notPoiList:i})},setSplitData:function(i,a,n){var s=(i||[]).slice(this.data.leftList.length),o=(a||[]).slice(this.data.rightList.length),r=(0,e.setDataWithIncrement)("leftList",s,this.data.leftList.length),h=(0,e.setDataWithIncrement)("rightList",o,this.data.rightList.length);this.setData(t(t(t({},r),h),{},{notPoiList:n}))},onItemTapV6:function(t){this.triggerEvent("onItemTap",t)},onElementTapV6:function(t){this.triggerEvent("onElementTap",t)}}});
},{isPage:false,isComponent:true,currentFile:'search/components/component-waterfall/waterfall.js'});require("search/components/component-waterfall/waterfall.js");$gwx80_XC_19=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_19 || [];
function gz$gwx80_XC_19_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'before-search-container'])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onNavBackIconTap'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([[6],[[7],[3,'searchBarData']],[3,'placeholder']])
Z([3,'content-container'])
Z([[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'inputValue']]])
Z(z[7])
Z(z[8])
Z(z[9])
Z([[7],[3,'source']])
Z([3,'sug-list'])
Z(z[7])
Z(z[8])
Z(z[9])
Z(z[15])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_19_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_19=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_19=true;
var x=['./search/pages/before-search/before-search.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_19_1()
var eBM=_n('view')
_rz(z,eBM,'class',0,e,s,gg)
var bCM=_mz(z,'search-bar',['bind:onDelInputTap',1,'bind:onKeyInput',1,'bind:onNavBackIconTap',2,'bind:onSearchBarConfirm',3,'bind:onSearchBarFocused',4,'focus',5,'inputValue',6,'options',7,'placeholder',8],[],e,s,gg)
_(eBM,bCM)
var oDM=_n('view')
_rz(z,oDM,'id',10,e,s,gg)
var xEM=_v()
_(oDM,xEM)
if(_oz(z,11,e,s,gg)){xEM.wxVkey=1
var oFM=_mz(z,'before-search',['inputValue',12,'options',1,'placeholder',2,'source',3],[],e,s,gg)
_(xEM,oFM)
}
else{xEM.wxVkey=2
var fGM=_mz(z,'sug-list',['id',16,'inputValue',1,'options',2,'placeholder',3,'source',4],[],e,s,gg)
_(xEM,fGM)
}
xEM.wxXCkey=1
xEM.wxXCkey=3
xEM.wxXCkey=3
_(eBM,oDM)
_(r,eBM)
var cHM=_n('weapp-comp-privacy')
_(r,cHM)
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_19";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_19();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/pages/before-search/before-search.wxml'] = [$gwx80_XC_19, './search/pages/before-search/before-search.wxml'];else __wxAppCode__['search/pages/before-search/before-search.wxml'] = $gwx80_XC_19( './search/pages/before-search/before-search.wxml' );
	;__wxRoute = "search/pages/before-search/before-search";__wxRouteBegin = true;__wxAppCurrentFile__="search/pages/before-search/before-search.js";define("search/pages/before-search/before-search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var a=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),e=function(a){return a&&a.__esModule?a:{default:a}};Object.defineProperty(exports,"__esModule",{value:!0});var r,s=e(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),o=require("../../utils/index"),i=require("../../utils/preload"),n=require("../../utils/constant"),c=require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js"),u=e(require("../../utils/api")),h=getApp(),l=n.BURIED_POINT_KEY.beforeSearch.cid,d={initiationSearchButtonMv:n.BURIED_POINT_KEY.beforeSearch.initiationSearchButtonMv,sugSearchButtonMv:n.BURIED_POINT_KEY.beforeSearch.sugSearchButtonMv};(0,require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js").page)({data:{searchBarData:{placeholder:"",inputValue:"",focus:!1,location:""},options:{},source:null,sugMvFirstRender:!1},extraData:{timer:null},metricsSetPageConfig:function(){return{pageNoContent:{timeout:1e4,contentContainer:"#content-container"}}},onLoad:function(a){this.setSearchbarPosition(),this.setPlaceholder(a),this.setData({options:a||{}}),this.setData({"searchBarData.focus":!0}),this.tryClearWaimaiPosCache();var t={module:"search",abtest:null};u.default.getAbtest().then((function(a){t.abtest=a.data.groupType,s.default.moduleView(d.initiationSearchButtonMv,t)}))},tryClearWaimaiPosCache:function(){var a=getCurrentPages(),t=a[a.length-2]&&a[a.length-2].route;t&&t===n.PAGES.result||(0,o.clearWaimaiPosCache)()},onShow:function(){var t=this;s.default.clearTag(this),r=+new Date-0,this.setData({"searchBarData.inputValue":h.globalData.SEARCH_INPUTVALUE},(function(){h.globalData.SEARCH_INPUTVALUE=void 0})),h.globalData.SEARCH_FOCUS&&setTimeout((function(){t.setData({"searchBarData.focus":!0},(function(){h.globalData.SEARCH_FOCUS=void 0}))}),500);var e={custom:{entrance:this.data.options.entrance||1,abtest:a({},n.AB_CONSTANT.SEARCH_PAGE_INDEX_PV,"new")}};s.default.pageView(l,e)},onHide:function(){s.default.pageDisappear({duration:+new Date-r}),clearInterval(this.extraData.timer),this.extraData.timer=null},onUnload:function(){(0,o.clearWaimaiPosCache)()},setSearchbarPosition:function(){var a=h.getMenuRect(h.globalData.sysInfo||t.getSystemInfoSync()),e=a.top,r=a.left,s=750/(h.globalData.sysInfo||t.getSystemInfoSync()).windowWidth;this.setData({"searchBarData.location":"margin-top: ".concat(e-2/s,"px; width: ").concat(r-20/s,"px;")})},setPlaceholder:function(a){var t=a.defaultWord,e={};try{e=JSON.parse(t||"{}")}catch(a){console.error(a)}var r=e.query;this.setData({"searchBarData.placeholder":r||""})},onKeyInput:function(a){if(this.setData({"searchBarData.inputValue":a.detail.value}),!this.data.sugMvFirstRender){var t={module:"search",abtest:null};u.default.getAbtest().then((function(a){t.abtest=a.data.groupType})),s.default.moduleView(d.sugSearchButtonMv,t),this.setData({sugMvFirstRender:!0})}},onSearchBarConfirm:function(){var a=this;this.extraData.sugListCom=this.selectComponent("#sug-list"),this.extraData.sugListCom&&this.extraData.sugListCom.reportSugListMV();var t={pageName:n.PAGES.before,searchType:n.PERF_REPORT_CUSTOM_KEY.NAVIGATE.on_search_bar_confirm};this.data.searchBarData.inputValue?((0,o.setHistorySearchList)({query:this.data.searchBarData.inputValue,icon:"",poiid:"",showtype:"",cate:this.data.options.cateId||n.DEFAULT_VALUES.cateId+"",type:"default"}),this.setData({source:0},(function(){(0,i.toSearchAndFetchData)({APP:h,routeType:"navigateTo",path:"/".concat(n.PAGES.result,"?q=").concat(a.data.searchBarData.inputValue,"&search_source=").concat(a.data.source,"&page_source=sug"),options:a.data.options,keyword:a.data.searchBarData.inputValue},t)}))):this.data.searchBarData.placeholder&&((0,o.setHistorySearchList)({query:this.data.searchBarData.placeholder,icon:"",poiid:"",showtype:"",cate:this.data.options.cateId||n.DEFAULT_VALUES.cateId,type:"default"}),this.setData({source:6},(function(){(0,i.toSearchAndFetchData)({APP:h,routeType:"navigateTo",path:"/".concat(n.PAGES.result,"?q=").concat(a.data.searchBarData.placeholder,"&search_source=").concat(a.data.source),options:a.data.options,keyword:a.data.searchBarData.placeholder},t)})))},onDelInputTap:function(){this.setData({"searchBarData.inputValue":"","searchBarData.focus":!0})},onSearchBarFocused:function(a){var t=(a.detail||{}).keybordHeight,e=void 0===t?0:t;this.data.searchBarData.focus||this.setData({"searchBarData.focus":!0}),(0,o.isLoginOnPhone)()&&(e>0?c.perf.add(n.PERF_REPORT_CUSTOM_KEY.KEYBOARD_EVOKE,{value:100,success:1,pageName:n.PAGES.before}):c.perf.add(n.PERF_REPORT_CUSTOM_KEY.KEYBOARD_EVOKE,{value:100,success:0,pageName:n.PAGES.before}))},onNavBackIconTap:function(){var a=getCurrentPages();(0,o.clearWaimaiPosCache)(),a&&1===a.length?t.redirectTo({url:n.HOME_PAGE_PATH}):t.navigateBack({delta:1})}});
},{isPage:true,isComponent:true,currentFile:'search/pages/before-search/before-search.js'});require("search/pages/before-search/before-search.js");$gwx80_XC_20=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_20 || [];
function gz$gwx80_XC_20_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_20_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_20_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_20_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_20_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_20_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_20=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_20=true;
var x=['./search/pages/city/city.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_20_1()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_20";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_20();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/pages/city/city.wxml'] = [$gwx80_XC_20, './search/pages/city/city.wxml'];else __wxAppCode__['search/pages/city/city.wxml'] = $gwx80_XC_20( './search/pages/city/city.wxml' );
	;__wxRoute = "search/pages/city/city";__wxRouteBegin = true;__wxAppCurrentFile__="search/pages/city/city.js";define("search/pages/city/city.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),r=require("../../../npm/@mtfe/archer/dist/es6/index.js").page,i=require("../../utils/index");r({onLoad:function(r){e.redirectTo({url:i.formatUrl("/mt/pages/city/city",r)})}});
},{isPage:true,isComponent:true,currentFile:'search/pages/city/city.js'});require("search/pages/city/city.js");$gwx80_XC_21=function(_,_v,_n,_p,_s,_wp,_wl,$gwn,$gwl,$gwh,wh,$gstack,$gwrt,gra,grb,TestTest,wfor,_ca,_da,_r,_rz,_o,_oz,_1,_1z,_2,_2z,_m,_mz,nv_getDate,nv_getRegExp,nv_console,nv_parseInt,nv_parseFloat,nv_isNaN,nv_isFinite,nv_decodeURI,nv_decodeURIComponent,nv_encodeURI,nv_encodeURIComponent,$gdc,nv_JSON,_af,_gv,_ai,_grp,_gd,_gapi,$ixc,_ic,_w,_ev,_tsd){return function(path,global){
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
var z=__WXML_GLOBAL__.ops_set.$gwx80_XC_21 || [];
function gz$gwx80_XC_21_1(){
if( __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1)return __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1
__WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1=[];
(function(z){var a=11;function Z(ops){z.push(ops)}
Z([3,'search-container'])
Z([[2,'!'],[[7],[3,'isDemotion']]])
Z([3,'onDelInputTap'])
Z([3,'onKeyInput'])
Z([3,'onNavBackIconTap'])
Z([3,'onSearchBarConfirm'])
Z([3,'onSearchBarFocused'])
Z([[6],[[7],[3,'searchBarData']],[3,'focus']])
Z([[6],[[7],[3,'searchBarData']],[3,'inputValue']])
Z([[7],[3,'options']])
Z([3,'content-container'])
Z(z[7])
Z([3,'sug-list'])
Z(z[8])
Z(z[9])
Z([[6],[[7],[3,'searchBarData']],[3,'placeholder']])
Z([3,'redirectTo'])
Z([[7],[3,'source']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'focus']]],[[2,'==='],[[7],[3,'resultPageVersion']],[1,'default']]])
Z([3,'pageGetSearchResult'])
Z([3,'pageSetData'])
Z([[7],[3,'deepSuggestList']])
Z([[7],[3,'fillRestPage']])
Z([3,'search-result'])
Z([[7],[3,'isLoadingResultPage']])
Z([[7],[3,'keyword']])
Z(z[9])
Z([[7],[3,'queryPramas']])
Z([[7],[3,'searchBarData']])
Z([[2,'&&'],[[2,'!'],[[6],[[7],[3,'searchBarData']],[3,'focus']]],[[2,'==='],[[7],[3,'resultPageVersion']],[1,'v6']]])
Z(z[19])
Z(z[20])
Z([3,'search-result-v6'])
Z(z[9])
Z(z[28])
})(__WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1);return __WXML_GLOBAL__.ops_cached.$gwx80_XC_21_1
}
__WXML_GLOBAL__.ops_set.$gwx80_XC_21=z;
__WXML_GLOBAL__.ops_init.$gwx80_XC_21=true;
var x=['./search/pages/search/search.wxml','../../tpls/search-result/search-result.wxml'];d_[x[0]]={}
var m0=function(e,s,r,gg){
var z=gz$gwx80_XC_21_1()
var cKM=e_[x[0]].i
_ai(cKM,x[1],e_,x[0],1,1)
var oLM=_n('view')
_rz(z,oLM,'class',0,e,s,gg)
var lMM=_v()
_(oLM,lMM)
if(_oz(z,1,e,s,gg)){lMM.wxVkey=1
var aNM=_mz(z,'search-bar',['bind:onDelInputTap',2,'bind:onKeyInput',1,'bind:onNavBackIconTap',2,'bind:onSearchBarConfirm',3,'bind:onSearchBarFocused',4,'focus',5,'inputValue',6,'options',7],[],e,s,gg)
_(lMM,aNM)
}
var tOM=_n('view')
_rz(z,tOM,'id',10,e,s,gg)
var ePM=_v()
_(tOM,ePM)
if(_oz(z,11,e,s,gg)){ePM.wxVkey=1
var bQM=_mz(z,'sug-list',['id',12,'inputValue',1,'options',2,'placeholder',3,'routeType',4,'source',5],[],e,s,gg)
_(ePM,bQM)
}
else if(_oz(z,18,e,s,gg)){ePM.wxVkey=2
var oRM=_mz(z,'search-result',['bind:pageGetSearchResult',19,'bind:pageSetData',1,'deepSuggestList',2,'fillRestPage',3,'id',4,'isLoadingResultPage',5,'keyword',6,'options',7,'queryPramas',8,'searchBarData',9],[],e,s,gg)
_(ePM,oRM)
}
else if(_oz(z,29,e,s,gg)){ePM.wxVkey=3
var xSM=_mz(z,'search-result-v6',['bind:pageGetSearchResult',30,'bind:pageSetData',1,'id',2,'options',3,'searchBarData',4],[],e,s,gg)
_(ePM,xSM)
}
ePM.wxXCkey=1
ePM.wxXCkey=3
ePM.wxXCkey=3
ePM.wxXCkey=3
_(oLM,tOM)
lMM.wxXCkey=1
lMM.wxXCkey=3
_(r,oLM)
var oTM=_n('weapp-comp-privacy')
_(r,oTM)
cKM.pop()
return r
}
e_[x[0]]={f:m0,j:[],i:[],ti:[x[1]],ic:[]}
if(path&&e_[path]){
return function(env,dd,global){$gwxc=0;var root={"tag":"wx-page"};root.children=[]
;g="$gwx80_XC_21";var main=e_[path].f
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
}(__g.a,__g.b,__g.c,__g.d,__g.e,__g.f,__g.g,__g.h,__g.i,__g.j,__g.k,__g.l,__g.m,__g.n,__g.o,__g.p,__g.q,__g.r,__g.s,__g.t,__g.u,__g.v,__g.w,__g.x,__g.y,__g.z,__g.A,__g.B,__g.C,__g.D,__g.E,__g.F,__g.G,__g.H,__g.I,__g.J,__g.K,__g.L,__g.M,__g.N,__g.O,__g.P,__g.Q,__g.R,__g.S,__g.T,__g.U,__g.V,__g.W,__g.X,__g.Y,__g.Z,__g.aa);if(__vd_version_info__.delayedGwx||false)$gwx80_XC_21();	if (__vd_version_info__.delayedGwx) __wxAppCode__['search/pages/search/search.wxml'] = [$gwx80_XC_21, './search/pages/search/search.wxml'];else __wxAppCode__['search/pages/search/search.wxml'] = $gwx80_XC_21( './search/pages/search/search.wxml' );
	;__wxRoute = "search/pages/search/search";__wxRouteBegin = true;__wxAppCurrentFile__="search/pages/search/search.js";define("search/pages/search/search.js",function(require,module,exports,window,document,frames,self,location,navigator,localStorage,history,Caches,screen,alert,confirm,prompt,XMLHttpRequest,WebSocket,Reporter,webkit,WeixinJSCore){
"use strict";var e=require("../../../@babel/runtime/helpers/defineProperty"),t=require("../../../@babel/runtime/helpers/regeneratorRuntime"),a=require("../../../@babel/runtime/helpers/asyncToGenerator"),r=require("../../../@babel/runtime/helpers/objectSpread2");require("../../../@babel/runtime/helpers/Arrayincludes");var n=require("../../../npm/@mtfe/mt-weapp-api/dist/index.js").getWx("search",{privacyMode:!1}),o=function(e){return e&&e.__esModule?e:{default:e}};Object.defineProperty(exports,"__esModule",{value:!0});var s,i=o(require("../../../npm/@analytics/wechat-sdk/lib/index.js")),c=o(require("../../utils/api")),u=o(require("../../utils/index")),l=o(require("./behaviors/search-bar")),d=require("../../utils/index"),h=require("../../utils/constant"),p=o(require("../../../npm/@mtfe/mt-weapp-event/lib/index.js")),f=getApp();(0,require("../../../npm/@wmfe/metrics-wxapp/dist/cjs/index.js").page)({behaviors:[l.default],extraData:{cityInfo:{},sysInfo:{},matchedSearchResult:{},searchResultV5Com:null,searchResultV6Com:null,searchResultCom:null,fmpPointHandler:null,fmpPointWithPreLoadHandler:null,demotionPointHandler:null,sdkVersion:"",unloadSource:"",routeHistory:[]},data:{searchBarData:{placeholder:"",inputValue:"",focus:!1},queryPramas:{},keyword:"",options:{},source:null,deepSuggestList:[],isLoadingResultPage:!1,resultPageVersion:"",isDemotion:!1},metricsSetPageConfig:function(){return{pageNoContent:{timeout:1e4,contentContainer:"#content-container"}}},onReady:function(){},onShow:function(){var e=this;i.default.clearTag(this),s=+new Date-0,n.onUserCaptureScreen((function(){c.default.reportScreenCapture({q:e.data.options.q||""}).then((function(){}))})),this.extraData.sdkVersion||(this.extraData.sdkVersion=n.getSystemInfoSync().SDKVersion),u.default.compareVersion(this.extraData.sdkVersion,"2.8.3")<=0&&n.showModal({title:"提示",content:"当前微信版本过低，部分功能无法使用，请升级到最新微信版本后重试。",showCancel:!1,success:function(e){e.confirm&&n.redirectTo({url:h.HOME_PAGE_PATH})}})},onHide:function(){i.default.pageDisappear({duration:+new Date-s})},onLoad:function(){var e=this,t=arguments.length>0&&void 0!==arguments[0]?arguments[0]:{};console.log("startTime: onLoad",+new Date);var a=this.handleDemotion(t);a||(this.initSearchPage(t),this.onAppRoute(),this.setData({options:t,source:t.search_source?Number(t.search_source):null,"searchBarData.inputValue":(0,d.decodeURIComponentSafely)(t.q)},(function(){u.default.setHistorySearchList({query:e.data.searchBarData.inputValue,icon:"",poiid:"",showtype:"",cate:e.data.options.cateId||h.DEFAULT_VALUES.cateId,type:"default"})})),this.initPosition())},onUnload:function(){if(this.tryClearWaimaiPosCache(),!this.extraData.unloadSource){var e=this.data,t=e.options,a=e.searchBarData;"sug"!==t.page_source||a.focus||(f.globalData.SEARCH_INPUTVALUE=a.inputValue)}n.offUserCaptureScreen&&n.offUserCaptureScreen()},onAppRoute:function(){var e=this;n.onAppRoute((function(t){e.extraData.routeHistory.push(getCurrentPages());var a=e.extraData.routeHistory;if(t.path===h.PAGES.result&&"navigateBack"===t.openType&&a.length>1){var r=a[a.length-2],n=r[r.length-1];["login/login-pages/subpages/entry/index","login/login-pages/subpages/bind/index"].includes(n.route)&&p.default.emit("onLoginBack")}}))},handleDemotion:function(e){if(!e.q){var t=getCurrentPages(),a=t.length;return a>1&&(this.extraData.demotionPointHandler=this.startMetricsPoint("search_demotion_point",{num:1}),this.extraData.demotionPointHandler.add({step:t[a-2].route}),this.extraData.demotionPointHandler.end()),this.setData({isDemotion:!0}),n.redirectTo({url:(0,d.formatUrl)("/".concat(h.PAGES.before),e)}),!0}return!1},initPosition:function(){var e=f.getMenuRect(f.globalData.sysInfo||n.getSystemInfoSync()),t=e.top,a=e.left,r=750/(f.globalData.sysInfo||n.getSystemInfoSync()).windowWidth;this.setData({"searchBarData.location":"margin-top: ".concat(t-2/r,"px; width: ").concat(a-20/r,"px;"),fillRestPage:"height: calc(100vh - ".concat(t,"px - 62rpx);")})},initSearchPage:function(e){var t=e.cateId,a=e.subCate,n=e.q,o=e.landmarkPoiId,s=e.isClickFromCateEntrance,i=e.entrance,c=r(r({},e),{},{q:n,entrance:i||h.DEFAULT_VALUES.entrance,cateId:a||t||h.DEFAULT_VALUES.cateId});o&&s&&(c.landmarkPoiId=o,c.isClickFromCateEntrance=s),this.getSearchResult(c)},getSearchResult:function(r,o){var s=this;console.log("startTime: getSearchResultStart",+new Date);try{if(r&&!r.waimaipos){var u=n.getStorageSync(h.STORAGE_KEY.searchLocationV6)||null;u&&(r.waimaipos=u,r.userChooseAddress="1")}}catch(e){console.error("getStorageSync_search.wxloc",e)}c.default.requestSearchResult(r).catch((function(e){return console.error("API.requestSearchResult",e),null})).then((function(c){if(console.log("startTime: getSearchResultEnd",+new Date),c){if(c&&"v6"===c.version)s.setData({"searchBarData.focus":!1,resultPageVersion:"v6"},a(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.t0=s.extraData.searchResultV6Com,e.t0){e.next=5;break}return e.next=4,(0,d.selectComponent)("#search-result-v6",s);case 4:e.t0=e.sent;case 5:s.extraData.searchResultV6Com=e.t0,s.extraData.searchResultV6Com.handleSearchResultV6(r,c,o);case 7:case"end":return e.stop()}}),e)}))));else if(c&&"direct"===c.type){n.hideToast();var u=c.extraInfoNative&&c.extraInfoNative.iUrl;n.redirectTo({url:u})}else s.setData({"searchBarData.focus":!1,resultPageVersion:"default"},a(t().mark((function e(){return t().wrap((function(e){for(;;)switch(e.prev=e.next){case 0:if(e.t0=s.extraData.searchResultCom,e.t0){e.next=5;break}return e.next=4,(0,d.selectComponent)("#search-result",s);case 4:e.t0=e.sent;case 5:s.extraData.searchResultCom=e.t0,s.extraData.searchResultCom.handleSearchResult(r,c,o);case 7:case"end":return e.stop()}}),e)}))));if(0===s.data.source||6===s.data.source){var l=s.data.options.entrance,p={searchkey:r.q,keyword:r.q,entrance:l||1,source:s.data.source,cate_id:s.data.options.cateId||h.DEFAULT_VALUES.cateId,abtest:e({},h.AB_CONSTANT.SEARCH_PAGE_START_SEARCH_MC,"new")},f={};f[h.BURIED_POINT_KEY.beforeSearch.cid]={bid:h.BURIED_POINT_KEY.beforeSearch.searchMC,searchkey:r.q,keyword:r.q,entrance:l||1,source:s.data.source,cate_id:s.data.options.cateId||h.DEFAULT_VALUES.cateId,abtest:e({},h.AB_CONSTANT.SEARCH_PAGE_START_SEARCH_MC,"new")},i.default.setTagWithCtx((0,d.getPageCtx)(),"group",f),i.default.moduleClick(h.BURIED_POINT_KEY.beforeSearch.searchMC,p,{cid:h.BURIED_POINT_KEY.beforeSearch.cid})}}else n.hideToast()})),n.showToast({title:"数据加载中...",icon:"loading",duration:1e4,mask:!0}),this.setData({keyword:r.q,queryPramas:r,isLoadingResultPage:!0,"searchBarData.inputValue":r.q})},pageSetData:function(e){this.setData(e.detail)},pageGetSearchResult:function(e){var t=e.detail,a=t.queryObj,r=t.callback;this.getSearchResult(a,r)},onShareAppMessage:function(){return{title:"吃喝玩乐 尽在美团",path:h.HOME_PAGE_PATH,imageUrl:"https://p0.meituan.net/travelcube/22a2db5792b2516f99456ef89c96dc7e310084.png"}},_eConfig:{fst:["matchedLoaded"],tti:["matchedLoaded","hotLoaded"]}});
},{isPage:true,isComponent:true,currentFile:'search/pages/search/search.js'});require("search/pages/search/search.js");